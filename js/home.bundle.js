const D = {
regions: {
center: "בנגקוק והסביבה",
and: "חוף אנדמן",
gulf: "איי המפרץ הדרומי",
east: "מפרץ מזרחי",
north: "צפון תאילנד",
isan: "איסן · צפון־מזרח",
},
seasons: {
center: ["נובמבר–פברואר לרוב נעים יותר", "מאי–אוקטובר בדרך כלל גשום יותר"],
and: ["נובמבר–אפריל", "מאי–אוקטובר · הים גלי יותר ויש שינויים בשיט"],
gulf: [
"ינואר–אפריל היא העונה היבשה, ופברואר–אפריל לרוב הנוחים ביותר. גם מאי–אוגוסט מתאימים, עם ממטרים קצרים",
"הגשמים מתחזקים לרוב באוקטובר–דצמבר, ונובמבר הוא לרוב החודש הגשום ביותר.",
],
east: ["נובמבר–פברואר לרוב נוח יותר", "מאי–אוקטובר בדרך כלל גשום יותר"],
north: ["נובמבר–פברואר לרוב קריר יותר", "מאי–אוקטובר בדרך כלל גשום יותר. במרץ–אפריל יש בצפון עשן משריפות חקלאיות, ומי שרגיש לזיהום אוויר כדאי שיבחר תקופה אחרת."],
isan: ["נובמבר–פברואר לרוב נעים יותר", "מאי–אוקטובר לרוב גשום; מצב הנהר משתנה"],
},
dest: [
{
id: "bkk",
name: "בנגקוק",
reg: "center",
sum: "עיר גדולה עם נהר פעיל, מקדשים ומרכזי קניות. בסיס טוב להתחלה או לסיום של טיול עם טיסות פנים.",
aud: "משפחות עם ילדים, זוגות, חברים וצעירים",
lo: 2,
hi: 4,
acc: "טיסות בינלאומיות וטיסות פנים. לפטאיה ולהואה הין אפשר להמשיך בנסיעה.",
chabad: "שני בתים: קאו סאן (פרה אתיט) וסוקומוויט (בית אלישבע)",
hl: [
"ארמון המלך הגדול",
"מקדש ואט פו",
"שוק סוף השבוע צ׳טוצ׳אק",
"שיט על נהר צ׳או פראיה",
"טיול יום לאיותאיה ברכבת או ברכב",
],
tags: ["שופינג", "תרבות", "חיי לילה"],
hotels: [
{
n: "Amari Bangkok",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW1hcmlfd2F0ZXJnYXRlX2Jhbmdrb2siLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון בפראטונאם, קרוב לשוק ול־CentralWorld. מתאים למי שרוצה לשלב קניות ולינה במרכז בנגקוק.",
photo: "photos/amari-bangkok.jpg",
stars: 5,
ratingSource: "https://www.amari.com/bangkok/at-a-glance",
},
{
n: "Pathumwan Princess Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGF0aHVtd2FuX3ByaW5jZXNzX2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון במתחם MBK בסיאם, בסיס נוח לקניות ולהתניידות ברכבת העילית בבנגקוק.",
stars: 5,
ratingSource: "https://www.tourismthailand.org/Accommodation/pathumwan-princess-hotel",
photo: "photos/pathumwan-princess.jpg",
},
{
n: "Riva Surya Bangkok",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicml2YV9zdXJ5YV9iYW5na29rX2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון בוטיק על הנהר באזור פרה אתיט, קרוב לרובע העתיק של בנגקוק.",
photo: "photos/bkk-riva-surya-bangkok.jpg",
stars: 4,
},
{
n: "ibis Bangkok Siam",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaWJpc19iYW5na29rX3NpYW0iLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון במרכז סיאם, ליד תחנת National Stadium. מתאים למי שמעדיף בסיס פשוט במרחק הליכה מהקניות.",
stars: 3,
ratingSource: "https://all.accor.com/hotel/8016/index.en.shtml",
photo: "photos/bkk-ibis-bangkok-siam.jpg",
},
{
n: "Holiday Inn Express Bangkok Siam",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaG9saWRheV9pbm5fZXhwcmVzc19iYW5na29rX3NpYW0iLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "בסיאם ליד תחנת National Stadium, בסיס נוח לקניות ולנסיעות ברכבת העילית.",
photo: "photos/bkk-holiday-inn-express-bangkok-siam.jpg",
stars: 4,
},
{
n: "Happy3 Residence",
t: "מלון בוטיק באזור סיאם, נוח למי שרוצה בסיס קרוב למרכז ולאצטדיון הלאומי.",
photo: "photos/bkk-happy3-residence.jpg",
searchUrl:
"https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaGFwcHlfM18yIiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
stars: 3,
ratingSource:
"https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaGFwcHlfM18yIiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Hotel Mercure Bangkok Siam",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWVyY3VyZV9iYW5na29rX3NpYW0iLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "ליד תחנת National Stadium ו־MBK. במלון בריכת גג, ונוח לשלב קניות וביקור במרכז האמנות של בנגקוק.",
stars: 4,
ratingSource: "https://all.accor.com/hotel/8015/index.en.shtml",
photo: "photos/bkk-hotel-mercure-bangkok-siam.jpg",
},
{
n: "Siam Kempinski",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2lhbV9rZW5waW5za2kiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון יוקרה בסיאם, ליד Siam Paragon, עם מתחם בריכות וגנים.",
photo: "photos/bkk-siam-kempinski.jpg",
stars: 5,
ratingSource: "https://www.kempinski.com/en/siam-hotel",
},
{
n: "Centara Grand",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV9ncmFuZF9hdF9jZW50cmFsd29ybGQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון במתחם CentralWorld, בלב אזור הקניות של בנגקוק.",
stars: 5,
ratingSource: "https://eiathailand.onep.go.th/UploadFile/11264025680922.pdf#page=32",
photo: "photos/bkk-centara-grand.jpg",
},
{
n: "Siam@Siam Design Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2lhbXNpYW1fZGVzaWduX2hvdGVsX19zcGEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון בעיצוב עכשווי באזור סיאם, ליד האצטדיון הלאומי ומרכזי הקניות.",
photo: "photos/bkk-siam-siam-design-hotel.jpg",
stars: 4,
ratingSource:
"https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2lhbXNpYW1fZGVzaWduX2hvdGVsX19zcGEiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "LiT BANGKOK Residence",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGl0X2Jhbmdrb2tfcmVzaWRlbmNlXzIiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
stars: 4,
t: "דירות אירוח בסיאם, מסוויטות סטודיו ועד דופלקסים",
photo: "photos/bkk-hotel-lit-bangkok.jpg",
tier: 5,
},
{
n: "White Ivory Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2hpdGVfaXZvcnlfYmVkX2FuZF9icmVha2Zhc3QiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון בוטיק בקלונג סאן, בסיס שקט יחסית בצד המערבי של הנהר.",
stars: 3,
ratingSource: "https://www.tourismthailand.org/Accommodation/white-ivory-hotel",
photo: "photos/bkk-white-ivory-hotel.jpg",
},
{
n: "Rembrandt Hotel Bangkok",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicmVtYnJhbmR0X2Jhbmdrb2siLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "סוקומוויט · בסיס ליד אסוק",
stars: 4,
ratingSource: "https://www.tourismthailand.org/Accommodation/rembrandt-hotel-bangkok-2",
photo: "photos/bkk-rembrandt-hotel-bangkok.jpg",
},
],
},
{
id: "hkt",
name: "פוקט",
reg: "and",
sum: "אי גדול שבו אפשר לבחור בין חוף שקט יחסית לאזור שוקק. נוח לשלב ימי מלון עם עיר עתיקה ושיט.",
aud: "משפחות עם ילדים, זוגות, חברים וצעירים",
lo: 4,
hi: 7,
acc: "טיסה לבנגקוק וממנה, נסיעה לקראבי ושיט לקו פי פי.",
chabad: "פאטונג",
hl: [
"חוף קאטה",
"העיר העתיקה של פוקט",
"תצפית קייפ פרומתפ",
"חוף פאטונג לטיול לאורך המפרץ",
"מקדש ואט צ׳אלונג",
"תצפית קארון",
"שקיעה בלאם פרומתפ",
],
tags: ["חופים", "שופינג", "חיי לילה"],
hotels: [
{
n: "Phuket Graceland Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGh1a2V0X2dyYWNlbGFuZF9yZXNvcnRfYW5kX3NwYSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/hkt-phuket-graceland-resort-and-spa.jpg",
stars: 5,
t: "פאטונג · בצד הצפוני של רצועת החוף",
tier: 4,
},
{
n: "Novotel Phuket Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibm92b3RlbF9waHVrZXRfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/hkt-novotel-phuket-resort.jpg",
stars: 4,
t: "אזור קלים בקצה הצפוני של פאטונג · על גבעה מעל החוף",
tier: 4,
},
{
n: "Sun Hill Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic3VuX2hpbGxfaG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/hkt-sun-hill-hotel.jpg",
stars: 3,
t: "מלון · מלון באזור דרך נאנאי בפאטונג",
tier: 3,
},
{
n: "The Crib Patong",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX2NyaWJfcGF0b25nIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/hkt-the-crib-patong.jpg",
t: "פאטונג · בריכה על הגג",
tier: 3,
stars: 4 },
{
n: "DoubleTree by Hilton Phuket Banthai Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZG91YmxldHJlZV9ieV9oaWx0b25fcGh1a2V0X2JhbnRoYWlfcmVzb3J0X2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/hkt-doubletree-by-hilton-phuket-banthai-resort.jpg",
photo: "photos/hkt-doubletree-by-hilton-phuket-banthai-resort.jpg",
t: "פאטונג · על דרך החוף",
tier: 4,
stars: 4 },
{
n: "Andaman Embrace Resort & Spa Patong Phuket",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW5kYW1hbl9lbWJyYWNlX3Jlc29ydF9fc3BhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/hkt-andaman-embrace-resort-and-spa-patong-phuket.jpg",
t: "פאטונג · ריזורט עם בריכות חיצוניות בקרבת החוף · 2 Hadpatong Road",
stars: 5,
ratingSource: "https://www.google.com/travel/hotels/entity/ChkIlPiEu5Put6qnARoML2cvMWhjM2pwNXo5EAE",
},
{
n: "Holiday Inn Express Phuket Patong Beach Central",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaG9saWRheV9pbm5fZXhwcmVzc19waHVrZXRfcGF0b25nX2JlYWNoX2NlbnRyYWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/hkt-holiday-inn-express-phuket-patong-beach-central.jpg",
t: "פאטונג · בריכה חיצונית ובריכת ילדים",
tier: 3,
stars: 4 },
{
n: "Novotel Phuket Vintage Park Resort",
photo: "photos/hkt-novotel-phuket-vintage-park.jpg",
stars: 4,
t: "פאטונג · ריזורט בדרך ראט אותית, במרחק הליכה מהחוף ומהקניות",
tier: 3,
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibm92b3RlbF9waHVrZXRfdmludGFnZV9wYXJrX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
],
},
{
id: "kbi",
name: "קראבי",
reg: "and",
sum: "צוקי גיר בולטים מעל המפרצים. או נאנג הוא בסיס נוח לשיט, ואילו ריילי מתאימה ליום חוף בין הצוקים.",
aud: "משפחות עם ילדים, זוגות, חברים ומחפשי שקט",
lo: 3,
hi: 5,
acc: "טיסת פנים מבנגקוק, כביש מפוקט וסירה מאו נאנג לריילי. לקו לנטה ממשיכים בהעברה משולבת.",
chabad: "",
hl: ["חוף ריילי", "חוף נופאראט תארה", "שיט לאיי פודה"],
tags: ["חופים", "טבע", "שקט"],
hotels: [
{
n: "Centara Ao Nang Beach Resort & Spa Krabi",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV9hb19uYW5nX2JlYWNoX3Jlc29ydF9zcGFfa3JhYmkiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/kbi-centara-ao-nang-beach-resort-and-spa-krabi.jpg",
stars: 4,
t: "על חוף או נאנג",
tier: 4,
},
{
n: "Holiday Inn Resort Krabi Ao Nang Beach",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaG9saWRheV9pbm5fcmVzb3J0X2tyYWJpX2FvX25hbmdfYmVhY2hfMiIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/kbi-holiday-inn-resort-krabi-ao-nang-beach.jpg",
stars: 4,
t: "או נאנג · בריכה ואפשרויות לינה למשפחות",
tier: 4,
},
{
n: "Centara Anda Dhevi Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV9hbmRhX2RoZXZpX3Jlc29ydF9hbmRfc3BhXzIiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/kbi-centara-anda-dhevi-resort-and-spa.jpg",
stars: 4,
t: "או נאנג · מגלשת מים ומועדון ילדים",
tier: 4,
},
{
n: "Aonang Fiore Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiXzB4MjZiMDEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/kbi-aonang-fiore-resort.jpg",
stars: 4,
t: "או נאנג · בריכת אינפיניטי ובריכת ילדים",
tier: 3,
},
{
n: "Aonang Goodwill Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW9uYW5nX2dvb2R3aWxsX2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/kbi-aonang-goodwill-hotel.jpg",
stars: 2,
t: "או נאנג · מלון קטן ופשוט, כרבע שעה הליכה מהחוף",
tier: 3,
},
{
n: "Aonang Villa Resort",
photo: "photos/kbi-aonang-villa-resort.jpg",
stars: 4,
t: "או נאנג · ריזורט על חוף או נאנג",
tier: 4,
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW9uYW5nX3ZpbGxhX3Jlc29ydF8yIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Krabi Tipa Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia3JhYmlfdGlwYV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/kbi-krabi-tipa-resort.jpg",
stars: 4,
t: "מלון · ריזורט באזור או נאנג",
tier: 3,
},
{
n: "Anana Ecological Resort Krabi",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW5hbmFfZWNvbG9naWNhbF9yZXNvcnRfa3JhYmkiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/kbi-anana-ecological-resort-krabi.jpg",
stars: 5,
t: "מלון · ריזורט באזור או נאנג",
tier: 4,
},
{
n: "Wake Up Aonang",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2FrZV91cF9hb25hbmdfaG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/kbi-wake-up-aonang.jpg",
stars: 3,
t: "או נאנג",
tier: 3,
},
{
n: "Panan Krabi Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGFuYW5fa3JhYmlfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/kbi-panan-krabi-resort.jpg",
stars: 4,
t: "או נאנג · בריכה על הגג ומועדון ילדים",
tier: 4,
},
{
n: "Red Ginger Chic Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicmVkX2dpbmdlcl9jaGljX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/kbi-red-ginger-chic-resort.jpg",
t: "או נאנג · קרוב לשתי רצועות החוף",
stars: 4,
ratingSource: "https://www.tourismthailand.org/Accommodation/red-ginger-chic-resort",
},
],
},
{
id: "phi",
name: "קו פי פי",
reg: "and",
sum: "איים קטנים עם מצוקי גיר ומים צלולים. הלינה מתרכזת בפי פי דון, שממנו יוצאים לשיט במפרצים הסמוכים.",
aud: "זוגות, חברים וצעירים. למשפחות לפי נוחות השיט",
lo: 2,
hi: 3,
acc: "מעבורת או סירה מפוקט או מקראבי.",
chabad: "",
hl: ["תצפית פי פי דון", "מפרץ לו בה קאו", "מפרץ מאיה"],
tags: ["חופים", "טבע", "חיי לילה"],
hotels: [
{
n: "SAii Phi Phi Island Village",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGhpX3BoaV9pc2xhbmRfdmlsbGFnZV9iZWFjaF9yZXNvcnRfMiIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/phi-saii-phi-phi-island-village.jpg",
stars: 5,
t: "מפרץ לו בה קאו בפי פי דון",
tier: 4,
},
{
n: "Phi Phi Holiday Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaG9saWRheV9pbm5fcmVzb3J0X3BoaV9waGlfaXNsYW5kIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/phi-phi-phi-holiday-resort.jpg",
stars: 4,
t: "חוף לאם טונג בצפון פי פי דון",
tier: 4,
},
{
n: "Phi Phi Natural Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGhpX3BoaV9uYXR1cmFsX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/phi-phi-phi-natural-resort.jpg",
stars: 4,
t: "חוף לאם טונג · על החוף, עם בריכת אינפיניטי ובריכת ילדים",
tier: 3,
},
{
n: "P.P. Erawan Palms Dive Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicF9wX2VyYXdhbl9wYWxtc19yZXNvcnRfMiIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/phi-pp-erawan-palms-resort.jpg",
stars: 3,
t: "חוף לאם טונג · על החוף, עם בריכה, בריכת ילדים ושתי מסעדות",
tier: 4,
},
{
n: "OUTRIGGER Phi Phi Island Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiemVhdm9sYV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/phi-outrigger-phi-phi-island-resort.jpg",
stars: 5,
t: "מלון · ריזורט בחוף לאם טונג, לשעבר Zeavola Resort",
tier: 4,
},
{
n: "Phi Phi Island Cabana",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGhpX3BoaV9pc2xhbmRfY2FiYW5hIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/phi-phi-phi-island-cabana.jpg",
t: "מפרץ טונסאי · מלון על קו המים עם בריכה ובריכת ילדים · 58 Moo 7, Ko Phi Phi Don",
tier: 4,
stars: 3,
ratingSource: "https://www.phiphiislandcabana.com/",
},
{
n: "Phi phi hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGhpX3BoaV9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/phi-phi-phi-hotel.jpg",
t: "טונסאי · במרחק הליכה קצר מהמזח ומהחנויות · 129 Moo 7, Ko Phi Phi Don",
tier: 3,
stars: 3,
},
{
n: "PP Mountain Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicHBfbW91bnRhaW5fYmVhY2hfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/phi-pp-mountain-beach-resort.jpg",
stars: 4,
t: "בריכה חיצונית ובריכת ילדים",
tier: 3,
},
{
n: "Phi Phi Bayview & Premier Resort",
photo: "photos/phi-phi-phi-bayview-premier.jpg",
stars: 3,
t: "חוף לאם הין · ריזורט מחוץ להמולה של טונסאי",
tier: 3,
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYXJheWFidXJpX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Phi Phi Nice Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGhpX3BoaV9uaWNlX2JlYWNoX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/phi-phi-phi-nice-beach-resort.jpg",
stars: 3,
t: "קו פי פי דון · אפשרות לינה בקרבת החוף · 17/1 Moo 7, Ko Phi Phi Don",
tier: 3,
},
],
},
{
id: "lan",
name: "קו לנטה",
reg: "and",
sum: "חופים ארוכים עם מרחב ושקיעות. מתאים למי שרוצה להישאר כמה ימים במקום אחד ולהאט את הקצב.",
aud: "משפחות עם ילדים, זוגות ומחפשי שקט",
lo: 3,
hi: 6,
acc: "מקראבי בהסעה עם מעבורת רכב.",
chabad: "",
hl: ["חוף קלונג דאו", "העיר העתיקה של לנטה", "פארק מו קו לנטה"],
tags: ["חופים", "שקט", "טבע"],
hotels: [
{
n: "Pimalai Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGltYWxhaV9yZXNvcnRfYW5kX3NwYSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/lan-pimalai-resort-spa.jpg",
stars: 5,
t: "מפרץ קנטיאנג בדרום האי · דוגמה ללינה באזור שקט",
tier: 5,
},
{
n: "Lanta Sand Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGFudGFfc2FuZF9yZXNvcnRfX3NwYSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/lan-lanta-sand-resort-spa.jpg",
stars: 4,
t: "לונג ביץ׳ (פרא אה) · לינה על החוף במערב האי",
tier: 4,
},
{
n: "Twin Lotus Resort and Spa",
photo: "photos/lan-twin-lotus-resort.jpg",
stars: 4,
t: "חוף קלונג דאו · ריזורט למבוגרים בלבד",
tier: 3,
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidHdpbl9sb3R1c19rb2hfbGFudGEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "The Lazy Lodge",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX2xhenlfbG9kZ2VfMiIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/lan-the-lazy-lodge.jpg",
stars: 4,
t: "חוף קלונג קונג · על החוף, עם בריכה חיצונית ומסעדה",
tier: 2,
},
{
n: "Tropicana Lanta Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2hhd19rYV9jaGVyX3Ryb3BpY2FuYV9sYW50YV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lan-tropicana-lanta-resort.jpg",
stars: 3,
t: "בריכה חיצונית ובריכת ילדים",
tier: 3,
},
{
n: "Arthaya Villas",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYXJ0aGF5YV92aWxsYXMiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lan-arthaya-villas.jpg",
stars: 3,
t: "מלון · מתחם וילות בקו לנטה",
tier: 4,
},
{
n: "Lanta Riviera Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGFudGFfcml2aWVyYV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lan-lanta-riviera-resort.jpg",
stars: 3,
t: "על החוף · פארק מים ומועדון ילדים",
tier: 3,
},
{
n: "Lanta Emerald Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGFudGFfZW1lcmFsZF9idW5nYWxvdyIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/lan-lanta-emerald-resort.jpg",
stars: 3,
t: "על החוף · בריכה, בריכת ילדים ומסעדה",
tier: 4,
},
{
n: "Alanta Villa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYWxhbnRhX3ZpbGxhXzIiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lan-alanta-villa.jpg",
stars: 4,
t: "חוף קלונג קונג · וילות עם בריכה פרטית",
tier: 3,
},
{
n: "Banana Beach Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFuYW5hX2JlYWNoX3Jlc29ydF8yIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/lan-banana-beach-hotel.jpg",
stars: 3,
t: "חוף קלונג דאו · על החוף, עם בריכה חיצונית",
tier: 3,
},
],
},
{
id: "sam",
name: "קוסמוי",
reg: "gulf",
sum: "אי נופש עם מבחר חופים, מלונות ומסעדות. בופוט מתאים לטיול ערב וצ׳אוונג מציע חוף ואווירה תוססת.",
aud: "משפחות עם ילדים, זוגות, חברים ומחפשי שקט",
lo: 4,
hi: 7,
acc: "טיסה מבנגקוק, או העברה דרך סוראט תאני ומעבורת. במעבורת ממשיכים לקופנגן ולקו טאו.",
chabad: "צ׳אוונג",
hl: [
"חוף צ׳אוונג",
"כפר הדייגים בבופוט",
"שיט לפארק הימי אנג תונג",
"זמן חוף בצ׳אוונג או למאי",
"טיול יום בסירה לפארק הימי אנג תונג",
],
tags: ["חופים", "חיי לילה", "טבע", "שקט"],
hotels: [
{
n: "OZO Chaweng Samui",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoib3pvX2NoYXdlbmdfc2FtdWlfNCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/sam-ozo-chaweng-samui.jpg",
stars: 4,
t: "חוף צ׳אוונג · קרוב בהליכה למרכז האזור לפי המלון",
tier: 4,
},
{
n: "Banana Fan Sea Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFuYW5hX2Zhbl9zZWFfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/sam-banana-fan-sea-resort.jpg",
stars: 4,
t: "צ׳אוונג",
tier: 4,
},
{
n: "Anantara Bophut Koh Samui Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW5hbnRhcmFfYm9waHV0X3Jlc29ydF9fc3BhX2tvaF9zYW11aSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/sam-anantara-bophut-koh-samui-resort.jpg",
stars: 5,
t: "בופוט · חלופה לצ׳אוונג באזור כפר הדייגים",
tier: 5,
},
{
n: "The Briza Beach Resort, Samui",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX2JyaXphX2JlYWNoX3Jlc29ydF9zYW11aSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/sam-the-briza-beach-resort-samui.jpg",
stars: 4,
t: "מלון · ריזורט באזור צ׳אוונג בקוסמוי",
tier: 5,
},
{
n: "Baan Samui Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFhbl9zYW11aV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/sam-baan-samui-resort.jpg",
stars: 4,
t: "חוף צ׳אוונג · על החוף, עם בריכה ובריכת ילדים",
tier: 4,
},
{
n: "The Library koh Samui resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX2xpYnJhcnkiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/sam-the-library-koh-samui-resort.jpg",
stars: 5,
t: "חוף צ׳אוונג · על החוף, עם בריכה חיצונית וחדר כושר",
tier: 5,
},
{
n: "Nora Buri Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibm9yYV9idXJpX3Jlc29ydF9fc3BhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/sam-nora-buri-resort-spa.jpg",
stars: 5,
t: "מלון · ריזורט באזור צ׳אוונג בקוסמוי",
tier: 5,
},
{
n: "Chaweng Regent",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2hhd2VuZ19yZWdlbnRfYmVhY2hfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/sam-chaweng-regent.jpg",
stars: 5,
t: "חוף צ׳אוונג · על החוף, עם מועדון ילדים",
tier: 4,
},
{
n: "Chaweng Garden Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2hhd2VuZ19nYXJkZW5fYmVhY2hfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/sam-chaweng-garden-beach-resort.jpg",
stars: 3,
t: "מלון · ריזורט חוף בצ׳אוונג",
tier: 3,
},
{
n: "Kings Garden Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia2luZ3NfZ2FyZGVuX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/sam-kings-garden-resort.jpg",
stars: 3,
t: "מלון · ריזורט בוטיק בחוף צ׳אוונג",
tier: 3,
},
{
n: "Samui Buri Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FtdWlfYnVyaV9iZWFjaF9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/sam-samui-buri-beach-resort.jpg",
t: "מאה נאם · אזור שקט בצפון האי",
stars: 4,
ratingSource: "https://www.tourismthailand.org/Accommodation/samui-buri-beach-resort",
},
{
n: "Chaweng Cove Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2hhd2VuZ19jb3ZlX2JlYWNoX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/sam-chaweng-cove-beach-resort.jpg",
t: "צ׳אוונג · על החוף",
stars: 3,
ratingSource: "https://www.tourismthailand.org/Accommodation/chaweng-cove-beach-resort",
},
],
},
{
id: "pha",
name: "קופנגן",
reg: "gulf",
sum: "בצפון ובמערב יש מפרצים רגועים, ובדרום־מזרח האווירה תוססת יותר סביב האד רין. בחירת החוף משנה את אופי השהות.",
aud: "זוגות, חברים, צעירים, מחפשי שקט ומשפחות לפי אזור הלינה",
lo: 3,
hi: 5,
acc: "הגעה במעבורת מקוסמוי או מהיבשת.",
chabad: "אזור סרי ת׳אנו",
hl: ["חוף האד רין", "חוף מאה האד", "אזור המפל תאן סאדט"],
tags: ["חופים", "שקט", "חיי לילה", "טבע"],
hotels: [
{
n: "Santhiya Koh Phangan Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FudGhpeWFfa29oX3BoYW5nYW5fcmVzb3J0X19zcGEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/pha-santhiya-koh-phangan-resort-and-spa.jpg",
stars: 5,
t: "אזור טונג נאי פאן בצפון־מזרח האי",
tier: 5,
},
{
n: "Phangan Akuna",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGhhbmdhbl9ha3VuYSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/pha-phangan-akuna.jpg",
stars: 3,
t: "מופיע ברשימת המלונות של חב״ד קופנגן",
tier: 3,
},
{
n: "Panviman Resort Koh Phangan",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGFudmltYW5fcmVzb3J0X2tvaF9waGFuZ2FuIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/pha-panviman-resort-koh-phangan.jpg",
stars: 5,
t: "טונג נאי פאן נוי · לינה באזור המפרץ בצפון־מזרח האי",
tier: 4,
},
{
n: "Malibu Beach Bungalows",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWFsaWJ1X2JlYWNoX2J1bmdhbG93cyIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/pha-malibu-beach-bungalows.jpg",
stars: 3,
t: "מפרץ צ׳אלוקלום · על החוף, עם בריכה",
tier: 3,
},
{
n: "Sense Asia Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2Vuc2VfYXNpYV9iZWFjaF9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/pha-sense-asia-resort.jpg",
stars: 3,
t: "על החוף, בין האד יאו להאד סאלאד · בריכה חיצונית ומסעדה",
tier: 3,
},
{
n: "Cookies Salad Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY29va2llc19zYWxhZF9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/pha-cookies-salad-resort.jpg",
stars: 3,
t: "חוף סאלאד · על החוף, עם בריכה, מגלשת מים ובריכת ילדים",
tier: 3,
},
{
n: "Cyana Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY3lhbmFfYmVhY2hfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/pha-cyana-beach-resort.jpg",
stars: 3,
t: "מפרץ ווק טום, סמוך למזח תונג סאלה · על החוף, עם בריכה",
tier: 3,
},
{
n: "SaladHut Ko Pha-ngan",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FsYWRfaHV0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/pha-saladhut-ko-pha-ngan.jpg",
stars: 4,
t: "ריזורט או יחידות אירוח",
tier: 3,
},
{
n: "Doubleduke Bungalow",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZG91YmxlX2R1a2VfYnVuZ2Fsb3dzIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/pha-double-duke-bungalows.jpg",
stars: 3,
t: "בית הארחה",
tier: 2,
},
],
},
{
id: "tao",
name: "קו טאו",
reg: "gulf",
sum: "אי קטן שמושך חובבי צלילה ושנורקלינג. מי שמעדיף להישאר על היבשה יכול ליהנות ממפרצים ותצפיות.",
aud: "זוגות, חברים, צעירים ומשפחות עם ילדים גדולים שאוהבים ים",
lo: 2,
hi: 4,
acc: "מעבורת מקוסמוי, מקופנגן או מצ׳ומפון.",
chabad: "",
hl: ["שיט לקו ננג יואן", "תצפית באי", "שנורקלינג במפרצים בהתאם לתנאי הים"],
tags: ["חופים", "טבע"],
hotels: [
{
n: "Koh Tao Cabana",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX3Rhb19jYWJhbmFfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/tao-koh-tao-cabana.jpg",
stars: 4,
t: "חוף סאירי · בסיס לחופשת חוף",
tier: 4,
},
{
n: "Sairee Hut Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FpcmVlX2h1dF9kaXZlX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/tao-sairee-hut-resort.jpg",
stars: 3,
t: "חוף סאירי · בסיס לטיול באזור החוף",
tier: 3,
},
{
n: "Ananda Villa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW5hbmRhX3ZpbGxhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/tao-ananda-villa.jpg",
stars: 3,
t: "מאה האד · על החוף, עם מסעדה",
tier: 3,
},
{
n: "Assava Dive Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYXNzYXZhX2RpdmVfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/tao-assava-dive-resort.jpg",
stars: 3,
t: "מפרץ צ׳אלוק באן קאו בדרום האי · על החוף, עם בריכה ומרכז צלילה",
tier: 3,
},
{
n: "Sairee View Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FpcmVlX3ZpZXdfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/tao-sairee-view-resort.jpg",
stars: 3,
t: "ריזורט עם בריכה חיצונית ונוף",
tier: 3,
},
{
n: "Thalassa Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhhbGFzc2FfNCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/tao-thalassa-hotel.jpg",
stars: 3,
t: "סאירי · כמה דקות הליכה מהחוף, ליד סאירי פלאזה",
tier: 3,
},
{
n: "Lotus Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibG90dXNfcGFyYWRpc2VfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/tao-lotus-resort.jpg",
stars: 3,
t: "מלון · Lotus Paradise Resort באזור סאירי בקו טאו",
tier: 3,
},
{
n: "Cape Shark Pool Villas",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2FwZV9zaGFya19wb29sX3ZpbGxhcyIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/tao-cape-shark-pool-villas.jpg",
stars: 4,
t: "מלון · וילות עם בריכות פרטיות בקו טאו",
tier: 4,
},
{
n: "Haadtien Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaGFhZHRpZW5fYmVhY2hfcmVzb3J0XzIiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/tao-haadtien-resort.jpg",
stars: 5,
t: "על החוף · חוף פרטי ובריכה עם נוף",
tier: 4,
},
{
n: "View Point Resort Koh Tao",
photo: "photos/tao-view-point-resort.jpg",
stars: 2,
t: "קו טאו · ריזורט עם נוף לים",
tier: 3,
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidmlld19wb2ludF9yZXNvcnRfIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
],
},
{
id: "cha",
name: "קו צ׳אנג",
reg: "east",
sum: "אי הררי מול מחוז טראט עם יער, מפלים וחופים. זהו חלק אחר של המפרץ, עם עונת גשם שונה מזו של קוסמוי.",
aud: "משפחות עם ילדים, זוגות, חברים ומחפשי שקט",
lo: 3,
hi: 6,
acc: "נסיעה מבנגקוק לאזור טראט ואז מעבורת.",
chabad: "",
hl: ["חוף ווייט סנד", "מפל קלונג פלו", "כפר סלאק פט"],
tags: ["חופים", "טבע", "שקט"],
hotels: [
{
n: "KC Grande Resort Koh Chang",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia2NfZ3JhbmRlX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cha-kc-grande-resort-koh-chang.jpg",
stars: 5,
t: "ווייט סנד ביץ׳",
tier: 4,
},
{
n: "Centara Koh Chang Tropicana Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV9rb2hfY2hhbmdfdHJvcGljYW5hX3Jlc29ydF8zIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cha-centara-koh-chang-tropicana-resort.jpg",
stars: 4,
t: "קלונג פראו · חלופה לרצועת ווייט סנד",
tier: 4,
},
{
n: "White Sand Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2hpdGVfc2FuZF9iZWFjaF9yZXNvcnRfMiIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cha-white-sand-beach-resort.jpg",
stars: 3,
t: "ווייט סנד ביץ׳ · בונגלוס על החוף, עם מסעדה",
tier: 3,
},
{
n: "Siam Bay Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2lhbV9iYXlfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cha-siam-bay-resort.jpg",
stars: 3,
t: "חוף קאי בה · על החוף, עם בריכה ובריכת ילדים",
tier: 3,
},
{
n: "Annika Koh Chang",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicmFtYXlhbmFfa29oX2NoYW5nX3Jlc29ydF9fc3BhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cha-annika-koh-chang.jpg",
stars: 3,
t: "מלון · ריזורט באזור קלונג פראו בקו צ׳אנג",
tier: 4,
},
{
n: "Barali Beach Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFyYWxpX2JlYWNoX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cha-barali-beach-resort-spa.jpg",
stars: 4,
t: "על החוף · ריזורט עם בריכה חיצונית ואזור חוף פרטי",
tier: 4,
},
{
n: "The Splash",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX2NoYW5nX2dyYW5kX2NhYmFuYSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cha-the-splash.jpg",
stars: 4,
t: "חוף קלונג פראו · על החוף, עם פארק מים, מגלשות ובריכת ילדים",
tier: 3,
},
{
n: "Baan Ton Rak Boutique Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFhbl90b25fcmFrX2JvdXRpcXVlX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cha-baan-ton-rak-boutique-resort.jpg",
stars: 3,
t: "מלון בוטיק עם בריכה חיצונית וגינה",
tier: 3,
},
{
n: "Koh Chang Paradise Resort & Spa",
photo: "photos/cha-koh-chang-paradise-resort.jpg",
stars: 3,
t: "קלונג פראו · ריזורט באזור החוף",
tier: 3,
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX2NoYW5nX3Jlc29ydF9fc3BhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
],
},
{
id: "cmi",
name: "צ׳יאנג מאי",
reg: "north",
sum: "עיר צפונית עם רובע עתיק ושווקים. נוח לצאת ממנה לטיולי הרים ולחזור בערב לאותו מלון.",
aud: "משפחות עם ילדים, זוגות, חברים ומחפשי שקט",
lo: 3,
hi: 5,
acc: "טיסה או רכבת מבנגקוק. לצ׳יאנג ראי ממשיכים בכביש.",
chabad: "בעיר",
hl: [
"מקדש דוי סוטפ",
"שמורת דוי אינתנון",
"מקדש ואט פרה סינג",
"יום בדוי אינתנון",
"כפר מאה קמפונג",
"מקדש צ׳די לואנג בעיר העתיקה",
],
tags: ["טבע", "תרבות", "שופינג"],
hotels: [
{
n: "Shangri-La Chiang Mai",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2hhbmdyaWxhX2hvdGVsX2NoaWFuZ19tYWkiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/cmi-shangri-la-chiang-mai.jpg",
t: "אזור צ׳אנג קלאן",
stars: 5,
ratingSource: "https://www.tourismthailand.org/Accommodation/shangri-la-hotel-chiang-mai-2",
},
{
n: "Dusit Princess Chiang Mai",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicm95YWxfcHJpbmNlc3NfY2hpYW5nX21haSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cmi-dusit-princess-chiang-mai.jpg",
stars: 4,
t: "אזור שוק הלילה · גישה נוחה לשיטוט בעיר",
tier: 4,
},
{
n: "At Chiang Mai Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYXRfY2hpYW5nX21haSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cmi-at-chiang-mai-hotel.jpg",
stars: 4,
t: "העיר העתיקה (סי פום) · בריכה חיצונית וחדר כושר",
tier: 3,
},
{
n: "U Chiang Mai",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidV9jaGlhbmdfbWFpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cmi-u-chiang-mai.jpg",
stars: 4,
t: "מלון · מלון בוטיק בצ׳יאנג מאי",
tier: 4,
},
{
n: "dusitD2 Chiang Mai Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZHVzaXRkMl9jaGlhbmdfbWFpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cmi-dusitd2-chiang-mai.jpg",
stars: 5,
t: "רחוב צ׳אנג קלאן, צמוד לשוק הלילה · בריכה חיצונית וספא",
tier: 4,
},
{
n: "Suriwongse Hotel Chiang Mai",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic3VyaXdvbmdzZV9ob3RlbF9jaGlhbmdfbWFpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cmi-movenpick-suriwongse-hotel-chiang-mai.jpg",
stars: 4,
t: "רחוב צ׳אנג קלאן, באזור שוק הלילה · בריכה חיצונית וספא",
tier: 4,
},
{
n: "Away Chiang Mai Thapae Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYXdheV9jaGlhbmdfbWFpX3RoYXBhZV9yZXNvcnRfYV92ZWdldGFyaWFuX3JldHJlYXQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/cmi-away-chiang-mai-thapae-resort.jpg",
stars: 4,
t: "אזור רחוב טאפה · ריזורט עם מסעדה טבעונית, בריכה וספא",
tier: 4,
},
{
n: "Wealth Boutique Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2VhbHRoX2JvdXRpcXVlX2hvdGVsX2NoaWFuZ19tYWkiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/cmi-wealth-boutique-hotel.jpg",
stars: 3,
t: "העיר העתיקה (פרה סינג) · מלון בוטיק עם בריכה חיצונית",
tier: 3,
},
{
n: "Tamarind Village",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGFtYXJpbmRfdmlsbGFnZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cmi-tamarind-village.jpg",
stars: 4,
t: "מלון · מלון בוטיק בעיר העתיקה של צ׳יאנג מאי",
tier: 4,
},
{
n: "Viang Thapae Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidmlhbmdfdGhhcGFlX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cmi-viang-thapae-resort.jpg",
stars: 4,
t: "סמטה 4 ברחוב טאפה · בריכה חיצונית וחדר כושר",
tier: 3,
},
{
n: "Holiday Garden Hotel & Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaG9saWRheV9nYXJkZW5fYW5kX3Jlc29ydF9jaGlhbmdfbWFpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cmi-holiday-garden-hotel-and-resort.jpg",
t: "Huay Kaew · ריזורט עירוני עם בריכה",
stars: 3,
ratingSource: "https://www.tourismthailand.org/Accommodation/holiday-garden-hotel-resort-2",
},
],
},
{
id: "cri",
name: "צ׳יאנג ראי",
reg: "north",
sum: "עיר קטנה יחסית בצפון, עם מקדשים בני זמננו ושדות מסביב. שווה לתת לה לילה או יותר כדי לטייל בקצב נינוח.",
aud: "זוגות, חברים, מחפשי שקט ומשפחות עם ילדים גדולים",
lo: 2,
hi: 3,
acc: "נסיעה מצ׳יאנג מאי או טיסת פנים מבנגקוק.",
chabad: "",
hl: ["המקדש הלבן", "המקדש הכחול", "מוזיאון באן דאם", "Wat_Rong_Khun-001.jpg"],
tags: ["טבע", "תרבות", "שקט"],
hotels: [
{
n: "Le Méridien Chiang Rai Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGVfbWVyaWRpZW5fY2hpYW5nX3JhaV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/cri-le-meridien-chiang-rai-resort.jpg",
stars: 5,
t: "על נהר קוק · לינה בסגנון ריזורט",
tier: 5,
},
{
n: "The Riverie by Katathani",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX3JpdmVyaWVfYnlfa2F0YXRoYW5pX3NoYV9leHRyYV9wbHVzIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cri-the-riverie-by-katathani.jpg",
stars: 5,
t: "ליד נהר קוק · ריזורט בתוך אזור העיר",
tier: 5,
},
{
n: "Wiang Inn Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2lhbmdfaW5uIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cri-wiang-inn-hotel.jpg",
stars: 4,
t: "רחוב פהוניותין במרכז העיר · בריכה חיצונית ומסעדה",
tier: 4,
},
{
n: "Mora Boutique Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW9yYV9ib3V0aXF1ZV9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cri-mora-boutique-hotel.jpg",
stars: 5,
t: "רחוב אוטראקיט במרכז העיר · בריכה, בריכת ילדים וספא",
tier: 3,
},
{
n: "Hop Inn Clock Tower",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaG9wX2lubl9jaGlhbmdfcmFpX2Nsb2NrX3Rvd2VyIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cri-hop-inn-clock-tower.jpg",
stars: 2,
t: "מרכז צ׳יאנג ראי · מלון פשוט עם קבלה 24 שעות וחניה",
tier: 2,
},
{
n: "Hi Chiangrai Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaGlfY2hpYW5ncmFpX2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/cri-hi-chiangrai-hotel.jpg",
stars: 3,
t: "רחוב פהוניותין במרכז העיר · בריכה מקורה ומסעדה",
tier: 3,
},
{
n: "Chedi Chiangrai Boutique Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia2FubGF5YV9wbGFjZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cri-chedi-chiangrai-boutique-hotel.jpg",
stars: 3,
t: "אזור רחוב ג׳ט יוד במרכז העיר · בית הארחה בוטיק",
tier: 3,
},
{
n: "B2 Night Bazaar Chiang Rai",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYjJfbmlnaHRfYmF6YWFyX2NoaWFuZ19yYWlfaG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/cri-b2-night-bazaar-chiang-rai.jpg",
stars: 2,
t: "מרכז צ׳יאנג ראי · מלון פשוט במרחק הליכה משוק הלילה, עם חניה",
tier: 2,
},
{
n: "Diamond Park Inn Chiang Rai Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZGlhbW9uZF9wYXJrX2lubl9jaGlhbmdyYWlfX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/cri-diamond-park-inn-chiang-rai-resort.jpg",
stars: 4,
t: "בריכה חיצונית ובריכת ילדים · חניה במקום",
tier: 4,
},
],
},
{
id: "pty",
name: "פטאיה",
reg: "east",
sum: "עיר חוף פעילה עם טיילת, אטרקציות משפחתיות ואפשרויות בילוי בערב. אפשר לצאת ממנה ליום חוף בקו לאן.",
aud: "משפחות עם ילדים, חברים, זוגות וצעירים",
lo: 2,
hi: 4,
acc: "נוסעים מבנגקוק בכביש.",
chabad: "",
hl: ["מקדש האמת", "הגן הבוטני נונג נוץ׳", "קו לאן"],
tags: ["חופים", "חיי לילה", "שופינג"],
hotels: [
{
n: "OZO North Pattaya",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoib3pvX25vcnRoX3BhdHRheWEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/pty-ozo-north-pattaya.jpg",
stars: 4,
t: "צפון פטאיה · בסיס עירוני סמוך לאזור החוף",
tier: 4,
},
{
n: "Dusit Thani Pattaya",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZHVzaXRfdGhhbmlfcGF0dGF5YSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/pty-dusit-thani-pattaya.jpg",
stars: 5,
t: "צפון פטאיה · ריזורט ליד החוף",
tier: 5,
},
{
n: "Sandy Spring Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiXzB4MTc2ZTUiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/pty-sandy-spring-hotel.jpg",
stars: 3,
t: "סוי 13, ליד דרך החוף של פטאיה · בריכה חיצונית ומסעדה",
tier: 3,
},
{
n: "Page 10 Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGFnZV8xMF9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/pty-page-10-hotel.jpg",
stars: 4,
t: "מלון · מלון במרכז פטאיה",
tier: 3,
},
{
n: "Flipper House",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZmxpcHBlcl9ob3VzZV9ob3RlbF8yIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/pty-flipper-house-hotel.jpg",
stars: 3,
t: "מלון · מלון בפטאיה, ליד אזור החוף",
tier: 3,
},
{
n: "Sunbeam Hotel Pattaya",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZWFzdGluX2hvdGVsX3BhdHRheWFfMiIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/pty-sunbeam-hotel-pattaya.jpg",
stars: 4,
t: "סוי 8, מרכז פטאיה · בריכה, בריכת ילדים ומועדון ילדים",
tier: 3,
},
{
n: "Baron Beach Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFyb25fYmVhY2hfaG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/pty-baron-beach-hotel.jpg",
stars: 4,
t: "מלון · מלון באזור סוי 9 בפטאיה",
tier: 3,
},
{
n: "Basaya Beach Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFzYXlhX2JlYWNoX2hvdGVsX19yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/pty-basaya-beach-hotel.jpg",
stars: 3,
t: "על קו החוף של פטאיה · בריכה חיצונית ומסעדה",
tier: 4,
},
{
n: "LK The Empress",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGtfdGhlX2VtcHJlc3NfcGF0dGF5YSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/pty-lk-the-empress.jpg",
stars: 4,
t: "סוי 12, על דרך החוף של פטאיה · בריכה חיצונית וחדר כושר",
tier: 4,
},
{
n: "Amari Pattaya",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW1hcmlfb2NlYW5fcGF0dGF5YV9mb3JtZXJseV9hbWFyaV9vcmNoaWRfcGF0dGF5YW9jZWFuX3Rvd2VyIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
stars: 5,
t: "צפון חוף פטאיה · ריזורט עם בריכות ומועדון ילדים",
photo: "photos/pty-amari-pattaya.jpg",
},
],
},
{
id: "hua",
name: "הואה הין",
reg: "center",
sum: "עיירת חוף עם טיילת שקטה יחסית ושוק לילה. בסיס נוח למי שרוצה לשלב ימי ים וטיול קצר מחוץ לעיר.",
aud: "משפחות עם ילדים, זוגות ומחפשי שקט",
lo: 3,
hi: 5,
acc: "נסיעה או רכבת מבנגקוק. לפארק קאו סאם רוי יוט ממשיכים ברכב.",
chabad: "",
hl: ["חוף הואה הין", "שוק הלילה של הואה הין", "פארק קאו סאם רוי יוט"],
tags: ["חופים", "שקט", "טבע"],
hotels: [
{
n: "Hua Hin Marriott Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWFycmlvdHRfaHVhX2hpbl9yZXNvcnRfc3BhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/hua-hua-hin-marriott-resort-spa.jpg",
stars: 5,
t: "על החוף, באזור מרכזי · דוגמה לריזורט למשפחות",
tier: 5,
},
{
n: "Hilton Hua Hin Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaGlsdG9uX2h1YV9oaW5fcmVzb3J0X19zcGEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/hua-hilton-hua-hin-resort-spa.jpg",
stars: 5,
t: "על החוף במרכז הואה הין · קרוב למסעדות העיר",
tier: 5,
},
{
n: "City Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2l0eV9iZWFjaF9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/hua-city-beach-resort.jpg",
stars: 3,
t: "רחוב דמנן קאסם במרכז הואה הין · בריכת גג",
tier: 3,
},
{
n: "The Standard",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX3N0YW5kYXJkX2h1YV9oaW4iLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/hua-the-standard.jpg",
stars: 5,
t: "מלון · ריזורט על החוף בהואה הין",
tier: 5,
},
{
n: "Laksasubha Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFhbl9sYWtzYXN1YmhhX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/hua-laksasubha-resort.jpg",
stars: 4,
t: "רחוב נרסדמרי במרכז הואה הין · על החוף, עם שתי בריכות",
tier: 4,
},
{
n: "Veranda Lodge",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidmVyYW5kYV9sb2RnZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/hua-veranda-lodge.jpg",
stars: 4,
t: "על החוף · בריכה חיצונית ואזור חוף פרטי",
tier: 4,
},
{
n: "Centara Grand Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV9ncmFuZF9iZWFjaF9yZXNvcnRfX3ZpbGxhc19odWFfaGluIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/hua-centara-grand-beach-resort.jpg",
stars: 5,
t: "רחוב דמנן קאסם, על החוף · מועדון ילדים, ספא ומגרשי טניס",
tier: 5,
},
{
n: "Hua Hin Grand Hotel & Plaza",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaHVhX2hpbl9ncmFuZF9ob3RlbF9hbmRfcGxhemEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/hua-hua-hin-grand-hotel-plaza.jpg",
stars: 3,
t: "מלון · מלון בהואה הין",
tier: 3,
},
{
n: "Capenidhra Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2FwZV9uaWRocmFfaG90ZWxfaHVhX2hpbiIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/hua-capenidhra-hotel.jpg",
stars: 5,
t: "מלון · מלון חוף בהואה הין",
tier: 4,
},
{
n: "Hua Hin Loft",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2l0aW5fbG9mdF9odWFfaGluIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/hua-hua-hin-loft.jpg",
stars: 3,
t: "מלון · מלון בהואה הין",
tier: 3,
},
],
},
{
id: "kol",
name: "קו לאן",
reg: "east",
sum: "אי קטן מול פטאיה עם חופים חוליים ומי טורקיז. טוואן הוא החוף התוסס, וסאמה או טיין מתאימים להפסקה שקטה יותר.",
aud: "משפחות, זוגות וחברים שרוצים יום חוף",
lo: 0,
hi: 0,
acc: "מעבורת או סירה מרציף באלי האי בפטאיה.",
chabad: "",
hl: ["יום חוף בטוואן", "רחצה בחוף סאמה", "חוף טיין במערב האי"],
tags: ["חופים", "טבע"],
hotels: [
{
n: "Tawaen beach resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGF3YWVuX2JlYWNoX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/kol-tawaen-beach-resort.jpg",
stars: 3,
t: "חוף טאוואן · על החוף, עם מסעדה",
tier: 3,
},
{
n: "Koh Larn Riviera",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX2xhcm5fcml2aWVyYSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/kol-koh-larn-riviera.jpg",
stars: 3,
t: "בין חוף טא יאי לחוף טאוואן · בריכה ובריכת ילדים, במרחק הליכה ממזח נא באן",
tier: 3,
},
{
n: "Tasana Koh Larn Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGFzYW5hX2Jhcl9hbmRfbHV4dXJ5X3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/kol-tasana-koh-larn-resort.jpg",
stars: 3,
t: "אתר המלון · קו לאן",
tier: 3,
},
{
n: "Lareena Resort by the Sea",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGFyZWVuYV9yZXNvcnRfYnlfdGhlX3NlYV9rb2hfbGFuIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/kol-lareena-resort-by-the-sea.jpg",
stars: 3,
t: "אתר המלון · קו לאן",
tier: 3,
},
{
n: "Ennkai Beachfront Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZW5ua2FpX2JlYWNoZnJvbnRfcmVzb3J0X2tvaF9sYXJuIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
stars: 3,
t: "אתר המלון · קו לאן",
tier: 3,
},
{
n: "Suntosa Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic3VudG9zYV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/kol-suntosa-resort.jpg",
stars: 3,
t: "אתר המלון · קו לאן",
tier: 3,
},
],
},
{
id: "kan",
name: "קנצ׳נבורי",
reg: "center",
lo: 2,
hi: 3,
sum: "נהר קוואי, היסטוריה ומפלים. כדאי להקדיש יום נפרד לאראוואן ולא לדחוס את כל האזור ליום אחד.",
acc: "מבנגקוק ברכב או ברכבת. למפלים ולמעבר הלפייר מתכננים נסיעה נפרדת.",
hl: ["מפל אראוואן", "הגשר על נהר קוואי", "מוזיאון ומסלול הלפייר פאס", "פארק סאי יוק"],
source: "https://www.tourismthailand.org/Trip-Planner/Suggestion-Detail/kanchanaburi-ratchaburi-3-days",
aud: "משפחות, זוגות וחובבי טבע ותרבות",
tags: ["טבע", "תרבות", "שקט"],
chabad: null,
hotels: [
{
n: "U Inchantree Kanchanaburi",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidV9pbmNoYW50cmVlX2thbmNoYW5hYnVyaSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "מלון בוטיק על הנהר, קרוב לגשר על נהר קוואי.",
photo: "photos/kan-u-inchantree-kanchanaburi.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidV9pbmNoYW50cmVlX2thbmNoYW5hYnVyaSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Dheva Mantra Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZGhldmFfbWFudHJhX3Jlc29ydF9hbmRfc3BhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט בסגנון קולוניאלי על גדת הנהר, כ־5 ק״מ ממרכז העיר.",
photo: "photos/kan-dheva-mantra-resort.jpg",
stars: 5,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZGhldmFfbWFudHJhX3Jlc29ydF9hbmRfc3BhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Natee The Riverfront Hotel Kanchanaburi",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibmF0ZWVfdGhlX3JpdmVyZnJvbnRfaG90ZWxfa2FuY2hhbmFidXJpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון על הנהר ברחוב ריבר קוואי, קרוב למרכז העיר.",
photo: "photos/kan-natee-the-riverfront-hotel-kanchanaburi.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibmF0ZWVfdGhlX3JpdmVyZnJvbnRfaG90ZWxfa2FuY2hhbmFidXJpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "River Kwai Resotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicml2ZXJfa3dhaV9yZXNvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט בקתות על גדת הנהר באזור סאי יוק, מחוץ לעיר ובלב הטבע.",
photo: "photos/kan-river-kwai-resotel.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicml2ZXJfa3dhaV9yZXNvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "River Kwai Jungle Rafts",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicml2ZXJfa3dhaV9qdW5nbGVfcmFmdHMiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון צף על רפסודות בנהר קוואי, באזור סאי יוק. חוויה פשוטה וקרובה לטבע.",
photo: "photos/kan-river-kwai-jungle-rafts.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicml2ZXJfa3dhaV9qdW5nbGVfcmFmdHMiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Felix River Kwai Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZmVsaXhfcml2ZXJfa3dhaV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "ריזורט על גדת נהר קוואי, מול הגשר המפורסם, עם גנים ובריכות.",
photo: "photos/kan-felix-river-kwai-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZmVsaXhfcml2ZXJfa3dhaV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
],
},
{
id: "pai",
name: "פאי",
reg: "north",
lo: 2,
hi: 3,
sum: "עיירה קטנה בעמק מוקף הרים, עם שוק ערב ותצפיות. טובה להפוגה בין ימי הטיול בצפון.",
acc: "מצ׳יאנג מאי במיניוואן או בהסעה פרטית בדרך הררית ומפותלת.",
hl: ["קניון פאי", "שוק הערב במרכז פאי", "מעיינות חמים באזור ת׳ה פאי"],
source: "https://www.tourismthailand.org/Articles/4-natural-tourist-attractions-in-mae-hong-son",
aud: "זוגות, חברים ומחפשי שקט",
tags: ["טבע", "תרבות", "שקט"],
chabad: "בית חב״ד פאי",
hotels: [
{
n: "Reverie Siam Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicmV2ZXJpZV9zaWFtIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט בוטיק עם בריכה, כקילומטר ממרכז פאי.",
photo: "photos/pai-reverie-siam-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicmV2ZXJpZV9zaWFtIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Belle Villa Resort Pai",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmVsbGVfdmlsbGFfcmVzb3J0X3BhaSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט בקתות שקט, כקילומטר וחצי ממרכז פאי.",
photo: "photos/pai-belle-villa-resort-pai.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmVsbGVfdmlsbGFfcmVzb3J0X3BhaSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Medio de Pai Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWVkaW9fZGVfcGFpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון במרכז פאי, במרחק הליכה מרחוב ההליכה.",
photo: "photos/pai-medio-de-pai-hotel.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWVkaW9fZGVfcGFpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Montis Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW9udGlzX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט 4 כוכבים, כקילומטר וחצי ממרכז פאי.",
photo: "photos/pai-montis-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW9udGlzX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Rim Pai Cottage",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicmltX3BhaV9jb3R0YWdlIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "בקתות על גדת נהר פאי, במרכז העיירה.",
photo: "photos/pai-rim-pai-cottage.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicmltX3BhaV9jb3R0YWdlIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Phu Pai Art Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGh1X3BhaV9hcnRfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט שקט מחוץ לעיירה, כ־4 ק״מ ממרכז פאי.",
photo: "photos/pai-phu-pai-art-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGh1X3BhaV9hcnRfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
],
},
{
id: "ubo",
name: "אובון רצ׳תאני · איסן",
reg: "isan",
lo: 2,
hi: 4,
sum: "בסיס בדרום־מזרח איסן להיכרות עם נהר המקונג, מקדשים ונופי סלע. את האתרים שמחוץ לעיר נוח לשלב ביום עם נהג.",
acc: "מבנגקוק אפשר לבדוק רכבת או טיסה פנימית; לאתרים על המקונג ממשיכים בכביש.",
hl: ["פארק פה טאם וציורי הסלע", "ואט פה תאט נונג בואה", "סם פאן בוק בעונה היבשה, כשהסלעים נחשפים מעל פני המקונג"],
source: "https://www.tourismthailand.org/Destinations/Provinces/ubon-ratchathani/587",
aud: "משפחות, זוגות וחובבי טבע ותרבות",
tags: ["טבע", "תרבות", "שקט"],
chabad: null,
hotels: [
{
n: "Centara Ubon",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV91Ym9uIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון של רשת סנטרה, כ־4 ק״מ ממרכז העיר.",
photo: "photos/ubo-centara-ubon.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV91Ym9uIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "V Hotel Ubon Ratchathani",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidl9ob3RlbF91Ym9uX3JhdGNoYXRoYW5pIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון 3 כוכבים, כ־3 ק״מ ממרכז העיר.",
photo: "photos/ubo-v-hotel-ubon-ratchathani.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidl9ob3RlbF91Ym9uX3JhdGNoYXRoYW5pIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Nevada Convention Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibmV2YWRhX2NvbnZlbnRpb25faG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון ברחוב צ׳איאנגקון, כ־2.5 ק״מ ממרכז העיר.",
photo: "photos/ubo-nevada-convention-hotel.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibmV2YWRhX2NvbnZlbnRpb25faG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Pathumrat",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGF0aHVtcmF0X2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון ברחוב צ׳איאנגקון, כ־2 ק״מ ממרכז העיר.",
photo: "photos/ubo-pathumrat.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGF0aHVtcmF0X2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Sri Isan Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic3JpX2lzYW5faG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון קטן במרכז העיר.",
photo: "photos/ubo-sri-isan-hotel.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic3JpX2lzYW5faG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
],
},
{
id: "udo",
name: "אודון תאני · איסן",
reg: "isan",
lo: 2,
hi: 3,
sum: "בסיס בצפון איסן. מתאים למי שרוצה לשלב את אגם הלוטוסים, מורשת מקומית וביקור בנונג קאי על המקונג.",
acc: "מבנגקוק אפשר לבדוק רכבת או טיסה פנימית. לאגם הלוטוסים ולנונג קאי ממשיכים בכביש.",
hl: [
"שיט באגם הלוטוסים האדומים בעונת הפריחה. בדקו זמינות סירות לתאריך שלכם",
"אתר המורשת באן צ׳יאנג",
"יום בנונג קאי על המקונג",
],
source: "https://www.tourismthailand.org/Articles/5-natural-wonders-en",
aud: "משפחות, זוגות וחובבי טבע ותרבות",
tags: ["טבע", "תרבות", "שקט"],
chabad: null,
hotels: [
{
n: "Prajaktra Design Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicHJhamFrdHJhX2Rlc2lnbl9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "מלון עיצוב, כ־3 ק״מ ממרכז העיר.",
photo: "photos/udo-prajaktra-design-hotel.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicHJhamFrdHJhX2Rlc2lnbl9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "VELA Dhi Udon Thani",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidmVsYV9kaGlfdWRvbl90aGFuaSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "מלון 4 כוכבים, כ־2 ק״מ ממרכז העיר.",
photo: "photos/udo-vela-dhi-udon-thani.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidmVsYV9kaGlfdWRvbl90aGFuaSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Charoen Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2hhcm9lbl9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "מלון ותיק במרכז העיר, ברחוב פוסרי.",
photo: "photos/udo-charoen-hotel.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2hhcm9lbl9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Napalai Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibmFwYWxhaV9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "מלון 3 כוכבים, כ־2.5 ק״מ ממרכז העיר.",
photo: "photos/udo-napalai-hotel.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibmFwYWxhaV9ob3RlbCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Paradise Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGFyYWRpc2VfaG90ZWxfdWRvbnRoYW5pIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון במרכז העיר, ברחוב פוסרי.",
photo: "photos/udo-paradise-hotel.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGFyYWRpc2VfaG90ZWxfdWRvbnRoYW5pIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Amman Unique Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW1tYW5fdW5pcXVlX2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון 4 כוכבים, כ־3 ק״מ ממרכז העיר.",
photo: "photos/udo-amman-unique-hotel.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW1tYW5fdW5pcXVlX2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
],
},
{
id: "ayu",
name: "איותאיה",
reg: "center",
lo: 1,
hi: 2,
sum: "מקדשים ואתרים היסטוריים בעיר הבירה העתיקה. אפשר לשלב כיום מבנגקוק או ללון כדי לטייל בקצב רגוע.",
acc: "מבנגקוק ברכבת או ברכב. בין המקדשים אפשר לתאם טוק־טוק מקומי.",
hl: ["ואט מהאטאט", "ואט צ׳איוואטתנאראם", "הפארק ההיסטורי של איותאיה"],
source: "https://www.tourismthailand.org/Destinations/Central/2",
aud: "משפחות, זוגות וחובבי טבע ותרבות",
tags: ["טבע", "תרבות", "שקט"],
chabad: null,
hotels: [
{
n: "Sala Ayutthaya",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FsYV9heXV0dGhheWEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון בוטיק על נהר צ׳או פראיה, כ־2 ק״מ ממרכז העיר העתיקה.",
photo: "photos/ayu-sala-ayutthaya.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FsYV9heXV0dGhheWEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "iuDia",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaXVkaWFfb25fdGhlX3JpdmVyIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון בוטיק קטן על גדת הנהר, כ־2 ק״מ ממרכז העיר העתיקה.",
photo: "photos/ayu-iudia.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaXVkaWFfb25fdGhlX3JpdmVyIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Krungsri River Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia3J1bmdzcmlfcml2ZXJfaG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון גדול על הנהר ברחוב רוג׳אנה, כקילומטר ממרכז העיר.",
photo: "photos/ayu-krungsri-river-hotel.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia3J1bmdzcmlfcml2ZXJfaG90ZWwiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Centara Ayutthaya",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV9heXV0dGhheWEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מלון של רשת סנטרה, מחוץ לעיר העתיקה. מתאים למי שמגיע ברכב.",
photo: "photos/ayu-centara-ayutthaya.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2VudGFyYV9heXV0dGhheWEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Baan Tye Wang Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFhbl90eWVfd2FuZ19ndWVzdGhvdXNlIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון קטן ושקט, כ־2.5 ק״מ ממרכז העיר העתיקה.",
photo: "photos/ayu-baan-tye-wang-hotel.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFhbl90eWVfd2FuZ19ndWVzdGhvdXNlIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Ayutthaya Grand Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYXl1dHRoYXlhX2dyYW5kX2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון פשוט ונוח ברחוב רוג׳אנה, קרוב למרכז.",
photo: "photos/ayu-ayutthaya-grand-hotel.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYXl1dHRoYXlhX2dyYW5kX2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
],
},
{
id: "sok",
name: "קאו סוק",
reg: "and",
lo: 2,
hi: 3,
sum: "יער גשם ואגם צ׳או לאן מוקף מצוקי גיר. בחרו בין לינה בכפר ליד הפארק לבין לינה צפה על האגם.",
acc: "הסעה בכביש מקאו לאק, פוקט, קראבי או סוראט תאני. לאגם צריך לתאם הגעה למזח בנפרד.",
hl: ["שיט באגם צ׳או לאן", "הליכה מודרכת ביער", "לינה בבקתות צפות, לפי זמינות", "Cheow_Lan_Lake.jpg"],
source:
"https://api-tourismproduct.tourismthailand.org/uploads/2025/10/ebook/All_Eng_Green_Tourism_compress/file/10c2f106-3262-4f29-9477-2be9a055ae0e.pdf#page=268",
aud: "משפחות, זוגות וחובבי טבע ותרבות",
tags: ["טבע", "תרבות", "שקט"],
chabad: null,
hotels: [
{
n: "Our Jungle Camp - Eco Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoib3VyX2p1bmdsZV9jYW1wX2Vjb19yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "בקתות ובתי עץ בג׳ונגל, באזור כפר קאו סוק.",
photo: "photos/sok-our-jungle-camp-eco-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoib3VyX2p1bmdsZV9jYW1wX2Vjb19yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Khao Sok Riverside Cottage",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia2hhb19zb2tfcml2ZXJzaWRlX2NvdHRhZ2VzIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "בקתות בג׳ונגל על גדת הנהר, באזור כפר קאו סוק.",
photo: "photos/sok-khao-sok-riverside-cottage.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia2hhb19zb2tfcml2ZXJzaWRlX2NvdHRhZ2VzIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Morning Mist Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW9ybmluZ19taXN0X3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט בכפר קאו סוק, קרוב לכניסה לפארק.",
photo: "photos/sok-morning-mist-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW9ybmluZ19taXN0X3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Khao Sok Cabana Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia2hhb19zb2tfY2FiYW5hX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "בקתות בכפר קאו סוק, קרוב לכניסה לפארק.",
photo: "photos/sok-khao-sok-cabana-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia2hhb19zb2tfY2FiYW5hX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Panvaree Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGFudmFyZWVfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט צף על אגם צ׳או לאן. מגיעים אליו בסירה.",
photo: "photos/sok-panvaree-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicGFudmFyZWVfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Elephant Hills",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZWxlcGhhbnRfaGlsbHMiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "מחנה אוהלי ספארי בג׳ונגל, ליד פארק קאו סוק.",
photo: "photos/sok-elephant-hills.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiZWxlcGhhbnRfaGlsbHMiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
],
},
{
id: "lak",
name: "קאו לאק",
reg: "and",
lo: 3,
hi: 5,
sum: "רצועת חוף שקטה מצפון לפוקט. מתאימה למשפחות ולזוגות שמעדיפים בסיס רגוע וטיולי יום.",
acc: "משדה התעופה בפוקט או מפוקט עצמה ממשיכים בנסיעה. לשיט לסימילן בודקים יציאה ממזח תאפ לאמו.",
hl: ["חוף נאנג תונג", "שוק באנג ניאנג", "שיט לסימילן בעונת הפתיחה של הפארק"],
source: "https://www.tourismthailand.org/Destinations",
aud: "משפחות, זוגות וחובבי טבע ותרבות",
tags: ["טבע", "חופים", "שקט"],
chabad: null,
hotels: [
{
n: "JW Marriott Khao Lak Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiandfbWFycmlvdHRfa2hhb19sYWtfcmVzb3J0X2FuZF9zcGEiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lak-jw-marriott-khao-lak-resort-spa.jpg",
stars: 5,
t: "קוק קאק · ריזורט גדול על החוף, מתאים למשפחות",
tier: 5,
},
{
n: "Pullman Khao Lak Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicHVsbG1hbl9raGFvX2xha19yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lak-pullman-khao-lak-resort.jpg",
stars: 5,
t: "פקרנג · ריזורט על החוף, שקט",
tier: 5,
},
{
n: "The Sarojin",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX3Nhcm9qaW4iLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lak-the-sarojin.jpg",
stars: 5,
t: "פקרנג · ריזורט בוטיק על החוף שמקבל אורחים מגיל 10",
tier: 5,
},
{
n: "Le Méridien Khao Lak Resort & Spa",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGVfbWVyaWRpZW5fa2hhb2xha19yZXNvcnRfc3BhIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
photo: "photos/lak-le-meridien-khao-lak-resort-spa.jpg",
stars: 5,
t: "באנג סאק · ריזורט גדול על החוף",
tier: 5,
},
{
n: "La Vela Khao Lak",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGFfdmVsYV9raGFvX2xhayIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/lak-la-vela-khao-lak.jpg",
stars: 5,
t: "קאו לאק · ריזורט מודרני על החוף עם חדרי משפחה",
tier: 5,
},
{
n: "Ramada Resort by Wyndham Khao Lak",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoicmFtYWRhX2toYW9fbGFrX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
photo: "photos/lak-ramada-resort-by-wyndham-khao-lak.jpg",
stars: 5,
t: "באנג ניאנג · על החוף, קרוב לשוק",
tier: 4,
},
{
n: "Moracea by Khao Lak Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW9yYWNlYV9ieV9raGFvX2xha19yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lak-moracea-by-khao-lak-resort.jpg",
stars: 5,
t: "באנג ניאנג · צעדים מהחוף",
tier: 4,
},
{
n: "The Waters Khao Lak by Katathani",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX3dhdGVyc19raGFvX2xha19ieV9rYXRhdGhhbmkiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lak-the-waters-khao-lak-by-katathani.jpg",
stars: 4,
t: "נאנג טונג · קרוב למסעדות ולחוף",
tier: 3,
},
{
n: "The Little Shore Khao Lak by Katathani",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX2xpdHRsZV9zaG9yZV9ieV9rYXRhdGhhbmlfa2hhb19sYWsiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
photo: "photos/lak-the-little-shore-khao-lak-by-katathani.jpg",
stars: 5,
t: "נאנג טונג · צעדים מהחוף",
tier: 3,
},
{
n: "Khaolak Laguna Resort",
photo: "photos/lak-khaolak-laguna-resort.jpg",
stars: 4,
t: "קוק קאק, קאו לאק · ריזורט באזור החוף",
tier: 3,
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia2hhb2xha19sYWd1bmFfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
],
},
{
id: "sme",
name: "קו סמט",
reg: "east",
lo: 2,
hi: 3,
sum: "אי קטן במחוז ראיונג, כשלוש שעות נסיעה מבנגקוק. חופים לבנים, מים שקטים ואווירה של חופשה קצרה, בלי טיסת פנים.",
acc: "נוסעים לבאן פה (ראיונג) וממשיכים במעבורת או בסירה מהירה לאי, כ־30–45 דקות. רוב האי הוא פארק לאומי ויש דמי כניסה.",
hl: ["חוף סאי קאו", "מפרץ וונג דואן", "שקיעה באאו פראו"],
source: "https://www.tourismthailand.org/Destinations",
aud: "משפחות, זוגות וחברים שרוצים חוף קרוב לבנגקוק",
tags: ["חופים", "קרוב לבנגקוק", "שקט"],
chabad: null,
hotels: [
{
n: "Ao Prao Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW9fcHJhb19yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "ריזורט במפרץ אאו פראו בצד המערבי של האי, עם חוף משלו ושקיעה.",
photo: "photos/sme-ao-prao-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW9fcHJhb19yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Samed Pavilion Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FtZWRfcGF2aWxpb25fcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט בוטיק עם בריכה, במרחק הליכה קצר מחוף סאי קאו.",
photo: "photos/sme-samed-pavilion-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FtZWRfcGF2aWxpb25fcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Sai Kaew Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FpX2thZXdfYmVhY2hfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט גדול על חוף סאי קאו, החוף המרכזי של האי.",
photo: "photos/sme-sai-kaew-beach-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2FpX2thZXdfYmVhY2hfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Vongdeuan Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidm9uZ2RldWFuX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט על מפרץ וונג דואן, עם מים רדודים שמתאימים לילדים.",
photo: "photos/sme-vongdeuan-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidm9uZ2RldWFuX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Mooban Talay Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW9vYmFuX3RhbGF5X3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט שקט במפרץ נוי נה בצפון האי, קרוב למזח.",
photo: "photos/sme-mooban-talay-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW9vYmFuX3RhbGF5X3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Baan Ploy Sea",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFhbl9wbG95X3NlYSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "מלון קטן באזור אאו פראו, בצד המערבי השקט של האי.",
photo: "photos/sme-baan-ploy-sea.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYmFhbl9wbG95X3NlYSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
],
},
{
id: "kud",
name: "קו קוד",
reg: "east",
lo: 3,
hi: 5,
sum: "אי ירוק ושקט בקצה המזרחי של תאילנד, ליד הגבול עם קמבודיה. חופים ריקים, מים צלולים וריזורטים קטנים, בלי חיי לילה.",
acc: "טיסת פנים לטראט, נסיעה של כשעה למזח לאם סוק, ומעבורת או קטמרן של כשעה עד שעה וחצי. אין מעבורת לרכבים.",
hl: ["חוף קלונג צ׳או", "מפרץ באנג באו", "מפלי קלונג צ׳או"],
source: "https://www.tourismthailand.org/Destinations",
aud: "זוגות ומשפחות שמחפשים שקט מוחלט",
tags: ["חופים", "שקט", "טבע"],
chabad: null,
hotels: [
{
n: "Shantaa Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2hhbnRhYV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "ריזורט וילות בצפון־מערב האי, ליד חוף קלונג צ׳או.",
photo: "photos/kud-shantaa-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2hhbnRhYV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Koh Kood Paradise Beach",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX2tvb2RfcGFyYWRpc2VfYmVhY2giLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "ריזורט על חוף טאפאו, אחד החופים הארוכים בצד המערבי.",
photo: "photos/kud-koh-kood-paradise-beach.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX2tvb2RfcGFyYWRpc2VfYmVhY2giLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Medee Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWVkZWVfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט על חוף טאפאו, בקתות על החול.",
photo: "photos/kud-medee-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWVkZWVfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Wendy The Pool Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2VuZHlfdGhlX3Bvb2xfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט עם בריכה בכפר קלונג צ׳או, קרוב לחוף ולמפל.",
photo: "photos/kud-wendy-the-pool-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2VuZHlfdGhlX3Bvb2xfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "The Beach Natural Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX2JlYWNoX25hdHVyYWxfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט בקתות על חוף שקט בדרום־מערב האי.",
photo: "photos/kud-the-beach-natural-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhlX2JlYWNoX25hdHVyYWxfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Captain Hook Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2FwdGFpbl9ob29rX3Jlc29ydF9rb2hfa29vZCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט בצד הדרומי של האי, רחוק מהכול.",
photo: "photos/kud-captain-hook-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2FwdGFpbl9ob29rX3Jlc29ydF9rb2hfa29vZCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
],
},
{
id: "lip",
name: "קו ליפה",
reg: "and",
lo: 3,
hi: 5,
sum: "אי קטן בדרום הרחוק, בתוך הפארק הימי טארוטאו. חופים לבנים, שנורקל מהחוף ואי בלי מכוניות.",
acc: "טסים להאט יאי, נוסעים כשעה וחצי–שעתיים למזח פאק בארה, וממשיכים בסירה מהירה של כשעה וחצי. הסירות יוצאות עד הצהריים המוקדמים.",
hl: ["חוף סאנרייז", "חוף פטאיה ורחוב ההליכה", "שנורקל באיי אדאנג וראווי"],
source: "https://www.tourismthailand.org/Destinations",
aud: "זוגות, חברים ומשפחות עם ילדים גדולים",
tags: ["חופים", "שנורקל", "שקט"],
chabad: null,
hotels: [
{
n: "Idyllic Concept Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaWR5bGxpY19jb25jZXB0X3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט מעוצב על חוף סאנרייז, הצד השקט של האי.",
photo: "photos/lip-idyllic-concept-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiaWR5bGxpY19jb25jZXB0X3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Ananya Lipe Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW5hbnlhX2xpcGVfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט 5 כוכבים עם וילות ובריכות, בחלק הצפוני של חוף פטאיה.",
photo: "photos/lip-ananya-lipe-resort.jpg",
stars: 5,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW5hbnlhX2xpcGVfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Mali Resort Pattaya Beach",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWFsaV9yZXNvcnRfcGF0dGF5YV9iZWFjaF9rb2hfbGlwZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט על חוף פטאיה, המרכז של האי.",
photo: "photos/lip-mali-resort-pattaya-beach.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibWFsaV9yZXNvcnRfcGF0dGF5YV9iZWFjaF9rb2hfbGlwZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Mountain Resort Koh Lipe",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW91bnRhaW5fcmVzb3J0X2tvaF9saXBlIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט על גבעה בקצה הצפוני של חוף סאנרייז, עם נוף לאיים.",
photo: "photos/lip-mountain-resort-koh-lipe.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibW91bnRhaW5fcmVzb3J0X2tvaF9saXBlIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Bundhaya Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYnVuZGhheWFfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט על חוף פטאיה, ליד המזח שאליו מגיעות הסירות.",
photo: "photos/lip-bundhaya-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYnVuZGhheWFfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Cabana Lipe Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2FiYW5hX2xpcGVfYmVhY2hfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט על החוף בקו ליפה, במרחק הליכה מרחוב ההליכה.",
photo: "photos/lip-cabana-lipe-beach-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2FiYW5hX2xpcGVfYmVhY2hfcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Wapi Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2FwaV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "ריזורט בקתות על חוף סאנרייז.",
photo: "photos/lip-wapi-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoid2FwaV9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
],
},
{
id: "yao",
name: "קו יאו נוי",
reg: "and",
lo: 2,
hi: 4,
sum: "אי שקט במפרץ פאנג נגה, חצי שעה בסירה מפוקט. כפרי דייגים, שדות אורז, אופניים וריזורטים קטנים מול צוקי הגיר.",
acc: "סירה מהירה ממזח באנג רונג בצפון־מזרח פוקט (כ־25 דקות מנמל התעופה), כחצי שעה הפלגה. יש גם סירות מקראבי.",
hl: ["טיול אופניים באי", "שייט לאיי הונג", "חוף פאסאי"],
source: "https://www.tourismthailand.org/Destinations",
aud: "זוגות ומשפחות שרוצות שקט ליד פוקט",
tags: ["שקט", "טבע", "חופים"],
chabad: null,
hotels: [
{
n: "Cape Kudu Hotel",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2FwZV9rdWR1X2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "מלון בוטיק 5 כוכבים בצד המזרחי של קו יאו נוי, מול צוקי המפרץ.",
photo: "photos/yao-cape-kudu-hotel.jpg",
stars: 5,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiY2FwZV9rdWR1X2hvdGVsIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Koyao Island Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia295YW9faXNsYW5kX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט וילות על החוף בצד המזרחי של קו יאו נוי.",
photo: "photos/yao-koyao-island-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia295YW9faXNsYW5kX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Koh Yao Chukit Dachanan Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX3lhb19jaHVraXRfZGFjaGFuYW5fcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט 3 כוכבים בקו יאו נוי, במחיר נוח.",
photo: "photos/yao-koh-yao-chukit-dachanan-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX3lhb19jaHVraXRfZGFjaGFuYW5fcmVzb3J0IiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "Lom Lae Beach Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibG9tX2xhZV9iZWFjaF9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "בקתות פשוטות על החוף בקו יאו נוי, לאווירה כפרית.",
photo: "photos/yao-lom-lae-beach-resort.jpg",
stars: 2,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibG9tX2xhZV9iZWFjaF9yZXNvcnQiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Anantara Koh Yao Yai Resort & Villas",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW5hbnRhcmFfa29oX3lhb195YWlfcmVzb3J0X3ZpbGxhcyIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט 5 כוכבים באי השכן קו יאו יאי, עם חוף ארוך ווילות עם בריכה.",
photo: "photos/yao-anantara-koh-yao-yai-resort-villas.jpg",
stars: 5,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoiYW5hbnRhcmFfa29oX3lhb195YWlfcmVzb3J0X3ZpbGxhcyIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Koh Yao Yai Village",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX3lhb195YWlfdmlsbGFnZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט 4 כוכבים באי השכן קו יאו יאי, על החוף.",
photo: "photos/yao-koh-yao-yai-village.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoia29oX3lhb195YWlfdmlsbGFnZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
],
},
{
id: "skt",
name: "סוקוטאי",
reg: "north",
lo: 2,
hi: 3,
sum: "בירת הממלכה התאילנדית הראשונה, מהמאה ה־13. פארק היסטורי של אונסק״ו עם מקדשים, בריכות לוטוס ופסלי בודהה, שמטיילים בו באופניים.",
acc: "טיסת פנים של כשעה ורבע מבנגקוק לסוקוטאי (בנגקוק איירווייז), או טיסה לפיטסאנולוק והמשך של כשעה בכביש. באוטובוס מבנגקוק כ־6–7 שעות.",
hl: ["הפארק ההיסטורי של סוקוטאי", "ואט סי צ׳ום", "סי סאטצ׳אנאלאי"],
source: "https://www.tourismthailand.org/Destinations",
aud: "חובבי היסטוריה ותרבות, משפחות עם ילדים גדולים",
tags: ["תרבות", "היסטוריה", "שקט"],
chabad: null,
hotels: [
{
n: "Sriwilai Sukhothai",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic3Jpd2lsYWlfc3VraG90aGFpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
t: "ריזורט בין שדות אורז באזור העיר העתיקה, קרוב לפארק ההיסטורי.",
photo: "photos/skt-sriwilai-sukhothai.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic3Jpd2lsYWlfc3VraG90aGFpIiwidHMiOiI0IiwidGVuYW50SWQiOjgsInRzX2lkIjo0fQ==",
},
{
n: "The Legendha Sukhothai",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGVnZW5kaGFfc3VraG90aGFpX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט בסגנון תאילנדי מסורתי באזור העיר העתיקה, ליד הפארק.",
photo: "photos/skt-the-legendha-sukhothai.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGVnZW5kaGFfc3VraG90aGFpX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Le Charme Sukhothai Historical Park Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGVfY2hhcm1lX3N1a2hvdGhhaSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט עם גנים ובריכה ליד הפארק ההיסטורי.",
photo: "photos/skt-le-charme-sukhothai-historical-park-resort.jpg",
stars: 4,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibGVfY2hhcm1lX3N1a2hvdGhhaSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Tharaburi Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhhcmFidXJpX3Jlc29ydF9zdWtob3RoYWkiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
t: "ריזורט בוטיק קטן על הכביש לפארק ההיסטורי.",
photo: "photos/skt-tharaburi-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoidGhhcmFidXJpX3Jlc29ydF9zdWtob3RoYWkiLCJ0cyI6IjQiLCJ0ZW5hbnRJZCI6OCwidHNfaWQiOjR9",
},
{
n: "Scent of Sukhothai Resort",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2NlbnRfb2Zfc3VraG90aGFpX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "ריזורט קטן ושקט באזור העיר העתיקה.",
photo: "photos/skt-scent-of-sukhothai-resort.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoic2NlbnRfb2Zfc3VraG90aGFpX3Jlc29ydCIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
{
n: "Lotus Village",
searchUrl: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibG90dXNfdmlsbGFnZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
t: "מלון בסגנון בתי עץ תאילנדיים במרכז העיר החדשה, קרוב לשוק.",
photo: "photos/skt-lotus-village.jpg",
stars: 3,
ratingSource: "https://www.raztours.co.il/hotel/eyJob3RlbElkIjoibG90dXNfdmlsbGFnZSIsInRzIjoiNCIsInRlbmFudElkIjo4LCJ0c19pZCI6NH0=",
},
],
},
],
routes: [
[["bkk", "hkt"], "עיר אחת ואי אחד, עם טיסה ביניהם והרבה זמן בחוף."],
[["bkk", "kbi", "lan"], "חוף אנדמן בקצב איטי, עם שילוב של צוקים וחופים רחבים."],
[["bkk", "hkt", "phi", "kbi"], "שלושה יעדי אנדמן עם שיט בין האיים וחופי קראבי."],
[["bkk", "hkt", "kbi"], "שני בסיסים בצד אנדמן, עם מעבר יבשתי ביניהם."],
[["bkk", "sam"], "זמן בעיר ואז חופשה מרוכזת בקוסמוי."],
[["bkk", "sam", "pha"], "שני איים סמוכים עם חופים שונים ומעבורת ביניהם."],
[["bkk", "sam", "pha", "tao"], "מסלול איים עם זמן לשנורקלינג ולמפרצים בקו טאו."],
[["bkk", "cmi"], "שווקים ועיר עתיקה לצד טיולי טבע בצפון."],
[["bkk", "cmi", "cri"], "טיול בצפון המשלב הרים, מקדשים ונסיעה בין שתי הערים."],
[["bkk", "hua"], "חופשת חוף עם מעבר יבשתי פשוט מבנגקוק."],
[["bkk", "pty"], "חוף, אפשרויות בילוי וטיול יום בקו לאן."],
[["bkk", "cha"], "קצב רגוע באי מיוער עם מפלים וחופים."],
],
conn: {
sme: "נסיעה לבאן פה ומעבורת",
kud: "טיסת פנים לטראט, הסעה למזח לאם סוק ומעבורת",
lip: "טיסת פנים להאט יאי, הסעה לפאק בארה וסירה מהירה",
yao: "טיסת פנים לפוקט וסירה ממזח באנג רונג",
skt: "טיסת פנים מבנגקוק לסוקוטאי",
"pty-sme": "הסעה לבאן פה (כשעה וחצי) ומעבורת",
"cha-kud": "סירה בין האיים דרך קו מאק (בעונה)",
"hkt-yao": "סירה מהירה ממזח באנג רונג, כחצי שעה",
"kbi-yao": "סירה מהירה מאאו נאנג או מתא לן",
"lan-lip": "סירה ישירה בעונה; בעונת הגשמים דרך פאק בארה",
"cmi-skt": "נסיעה בכביש, כ־4–5 שעות",
"skt-cmi": "נסיעה בכביש, כ־4–5 שעות",
hkt: "טיסת פנים מבנגקוק",
kbi: "טיסת פנים מבנגקוק",
sam: "טיסת פנים מבנגקוק",
cmi: "טיסה או רכבת מבנגקוק",
hua: "נסיעה או רכבת מבנגקוק",
pty: "נסיעה מבנגקוק",
cha: "נסיעה לטראט ומעבורת",
"kbi-lan": "הסעה ומעבורת רכב",
"hkt-phi": "מעבורת או סירה",
"phi-kbi": "מעבורת או סירה",
"hkt-kbi": "נסיעה בכביש",
"sam-pha": "מעבורת",
"pha-tao": "מעבורת",
"cmi-cri": "נסיעה בכביש",
kan: "רכב או רכבת מבנגקוק לקנצ׳נבורי",
ayu: "רכב או רכבת מבנגקוק לאיותאיה",
ubo: "מבנגקוק לאובון רצ׳תאני ברכבת או בטיסת פנים",
udo: "מבנגקוק לאודון תאני ברכבת או בטיסת פנים",
pai: "טיסה או רכבת לצ׳יאנג מאי והמשך בכביש לפאי",
"cmi-pai": "מיניוואן או הסעה פרטית בכביש מצ׳יאנג מאי לפאי",
"kan-ayu": "הסעה יבשתית בין קנצ׳נבורי לאיותאיה",
"hkt-lak": "הסעה בכביש בין פוקט לקאו לאק",
"lak-sok": "הסעה בכביש בין קאו לאק לקאו סוק",
"hkt-sok": "הסעה יבשתית בין פוקט לקאו סוק",
"kbi-sok": "הסעה יבשתית בין קראבי לקאו סוק",
"kbi-lak": "הסעה יבשתית בין קראבי לקאו לאק",
"bkk-lak": "טיסת פנים לפוקט והמשך בכביש לקאו לאק",
"bkk-sok": "טיסת פנים לסוראט תאני או לפוקט והמשך בכביש לקאו סוק",
},
credits: {
kud: {
caption: "שרטון חול בקו קוד",
artist: "Vyacheslav Argenberg",
license: "CC BY 4.0",
licenseUrl: "https://creativecommons.org/licenses/by/4.0",
page: "https://commons.wikimedia.org/wiki/File:Koh_Kut,_Thailand,_Sand_bank.jpg",
},
skt: {
caption: "ואט מהאטאט, הפארק ההיסטורי של סוקוטאי",
artist: "Kriengsak Jirasirirojanakorn",
license: "CC BY-SA 4.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
page: "https://commons.wikimedia.org/wiki/File:วัดมหาธาตุ_(อุทยานประวัติศาสตร์สุโขทัย)_2.jpg",
},
yao: {
caption: "צוקי מפרץ פאנג נגה מקו יאו נוי",
artist: "Vyacheslav Argenberg",
license: "CC BY 4.0",
licenseUrl: "https://creativecommons.org/licenses/by/4.0",
page: "https://commons.wikimedia.org/wiki/File:Koh_Yao_Noi,_Limestone_formations_in_Phang_Nga_Bay,_Thailand.jpg",
},
lip: {
caption: "חוף בקו ליפה",
artist: "VascoPlanet World Photography",
license: "CC BY 3.0",
licenseUrl: "https://creativecommons.org/licenses/by/3.0",
page: "https://commons.wikimedia.org/wiki/File:Koh_Lipe_island_coast.jpg",
},
sme: {
caption: "חוף סאי קאו, קו סמט",
artist: "Adam",
license: "CC BY 2.0",
licenseUrl: "https://creativecommons.org/licenses/by/2.0",
page: "https://commons.wikimedia.org/wiki/File:Hat_Saikaew,_Koh_Samet.jpg",
},
cmi: {
caption: "מקדש דוי סוטפ, צ׳יאנג מאי",
artist: "ผู้สร้างสรรค์ผลงาน/ส่งข้อมูลเก็บในคลังข้อมูลเสรีวิกิมีเดียคอมมอนส์ - เทวประภาส ม",
license: "CC BY 3.0",
licenseUrl: "https://creativecommons.org/licenses/by/3.0",
page: "https://commons.wikimedia.org/wiki/File:Phra_That_Doi_Suthep_01.jpg",
},
cha: {
caption: "חוף לונלי ביץ׳, קו צ׳אנג",
artist: "Minnullins",
license: "CC0",
licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
page: "https://commons.wikimedia.org/wiki/File:Lonely.JPG",
},
phi: {
licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
artist: "Diego Delso",
license: "CC BY-SA 3.0",
caption: "קו פי פי",
page: "https://commons.wikimedia.org/wiki/File:Playa_Maya,_Ko_Phi_Phi,_Tailandia,_2013-08-19,_DD_06.JPG",
},
bkk: {
licenseUrl: "https://creativecommons.org/licenses/by/4.0",
artist: "Original image: Ninara from Helsinki, Finland.  Edit: TSP",
license: "CC BY 4.0",
caption: "בנגקוק",
page: "https://commons.wikimedia.org/wiki/File:Wat_Phra_Kaew_by_Ninara_TSP_edit_crop.jpg",
},
cri: {
caption: "המקדש הלבן בצ׳יאנג ראי",
artist: "Ddalbiez",
license: "CC BY-SA 3.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
page: "https://commons.wikimedia.org/wiki/File:Wat_Rong_Khun-001.jpg",
},
tao: {
caption: "קו ננג יואן ליד קו טאו",
artist: "Roma Neus",
license: "CC BY 3.0",
licenseUrl: "https://creativecommons.org/licenses/by/3.0",
page: "https://commons.wikimedia.org/wiki/File:Ko_Tao_2015%2C_febr._-_panoramio_(4).jpg",
},
kbi: {
caption: "חוף ריילי, קראבי",
artist: "Wendy Harman",
license: "CC BY 2.0",
licenseUrl: "https://creativecommons.org/licenses/by/2.0",
page: "https://commons.wikimedia.org/wiki/File:Railay.jpg",
},
hua: {
caption: "מפרץ הואה הין",
artist: "Ahoerstemeier",
license: "CC BY-SA 3.0",
licenseUrl: "http://creativecommons.org/licenses/by-sa/3.0/",
page: "https://commons.wikimedia.org/wiki/File:Hua_Hin_hotels.jpg",
},
lan: {
caption: "חוף קלונג קונג, קו לנטה",
artist: "Marcin Konsek",
license: "CC BY-SA 4.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
page: "https://commons.wikimedia.org/wiki/File:2016_Prowincja_Krabi%2C_Ko_Lanta_Yai%2C_Pla%C5%BCa_Klong_Khong_(17).jpg",
},
hkt: {
caption: "חוף קאטה, פוקט",
artist: "HutheMeow",
license: "CC BY-SA 4.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
page: "https://commons.wikimedia.org/wiki/File:Kata_beach_in_the_morning_(Sth).jpg",
},
pty: {
caption: "מפרץ פטאיה",
artist: "Don Ramey Logan",
license: "CC BY-SA 3.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
page: "https://commons.wikimedia.org/wiki/File:Pattaya_Thailand_skyline_photo_Don_Ramey_Logan.jpg",
},
pha: {
licenseUrl: "https://creativecommons.org/licenses/by/2.0",
artist: "Fabio Achilli from Milano, Italy",
license: "CC BY 2.0",
caption: "חוף הזריחה בהאד רין, קופנגן",
page: "https://commons.wikimedia.org/wiki/File:Koh_Phangan,_Haad_Rin_Sunrise_Beach_(6218403786).jpg",
},
sam: {
caption: "חוף צ׳אווג נוי, קוסמוי",
artist: "Roma Neus",
license: "CC BY 3.0",
licenseUrl: "https://creativecommons.org/licenses/by/3.0",
page: "https://commons.wikimedia.org/wiki/File:Chaweng-Noi_Samui_2013_may_-_panoramio_(11).jpg",
},
kol: {
caption: "חוף בקו לאן",
artist: "Terry.lives.in.tokyo",
license: "CC BY-SA 3.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
page: "https://commons.wikimedia.org/wiki/File:OCT2010VN_246.JPG",
},
kan: {
caption: "הגשר על הנהר קוואי, קנצ׳נבורי",
artist: "Krzysztof Golik",
license: "CC BY-SA 4.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
page: "https://commons.wikimedia.org/wiki/File:River_Kwai_bridge_(20).jpg",
},
pai: {
caption: "עמק פאי והנהר",
artist: "Lestermandersson",
license: "CC BY-SA 3.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
page: "https://commons.wikimedia.org/wiki/File:Pai_river%2C_north_of_Pai%2C_Mae_Hong_Son%2C_Thailand.jpg",
},
sok: {
caption: "אגם צ׳או לאן, קאו סוק",
artist: "Vyacheslav Argenberg",
license: "CC BY 4.0",
licenseUrl: "https://creativecommons.org/licenses/by/4.0",
page: "https://commons.wikimedia.org/wiki/File:Karst_formations_on_Cheow_Lan_Lake%2C_Thailand.jpg",
},
ayu: {
page: "https://commons.wikimedia.org/wiki/File:Wat_Chaiwatthanaram,_Ayutthaya,_Thailand.jpg",
artist: "Stefan Fussan",
license: "CC BY-SA 2.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
caption: "ואט צ׳איוואטתנאראם, איותאיה",
},
lak: {
caption: "חוף קאו לאק",
artist: "Allen",
license: "CC BY 2.0",
licenseUrl: "https://creativecommons.org/licenses/by/2.0",
page: "https://commons.wikimedia.org/wiki/File:Khao_Lak_Beach%2C_Le_Meridien.jpg",
},
ubo: {
caption: "פסטיבל הנרות של אובון רצ׳תאני",
artist: "PhiPhiUbon",
license: "CC0",
licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
page: "https://commons.wikimedia.org/wiki/File:Wat_Phra_That_Nong_Bua_in_Ubon_Ratchathani_Candle_Festival_-_July_2026.jpg",
},
udo: {
caption: "המקדש הסיני באודון תאני",
artist: "Stefan Fussan",
license: "CC BY-SA 3.0",
licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
page: "https://commons.wikimedia.org/wiki/File:Udon_Thani_-_Chinese_Shrine_-_0004.jpg",
},
},
};
;
const IMG = {
bkk: "photos/bkk.jpg",
cha: "photos/destination-cha.jpg",
cmi: "photos/destination-cmi.jpg",
cri: "photos/cri.jpg",
hkt: "photos/hkt.jpg",
hua: "photos/destination-hua.jpg",
kbi: "photos/destination-kbi.jpg",
kol: "photos/destination-kol.jpg",
lan: "photos/destination-lan.jpg",
pha: "photos/destination-pha.jpg",
phi: "photos/phi.jpg",
pty: "photos/pty.jpg",
sam: "photos/destination-sam.jpg",
tao: "photos/tao.jpg",
kan: "photos/destination-kan.jpg",
pai: "photos/destination-pai.jpg",
sok: "photos/destination-sok.jpg",
ayu: "photos/destination-ayu.jpg",
lak: "photos/destination-lak.jpg",
ubo: "photos/destination-ubo.jpg",
udo: "photos/destination-udo.jpg",
sme: "photos/destination-sme.jpg",
kud: "photos/destination-kud.jpg",
lip: "photos/destination-lip.jpg",
yao: "photos/destination-yao.jpg",
skt: "photos/destination-skt.jpg",
};
;
const paidActivities = {
bkk: [
[
"SEA LIFE Bangkok",
"אקווריום ב־Siam Paragon עם מנהרה תת־ימית",
"https://www.visitsealife.com/bangkok/en/tickets/",
],
[
"הארמון הגדול",
"מתחם הארמון ומקדש הבודהה מאמרלד. כדאי להקדיש כשעתיים",
"https://www.royalgrandpalace.th/en/home",
"Grand Palace Bangkok.jpg",
],
["Mahanakhon SkyWalk", "תצפית על בנגקוק עם רצפת זכוכית בגג", "https://kingpowermahanakhon.co.th/"],
[
"Dream World",
"פארק שעשועים מצפון לעיר. בחרו כרטיס לפי סוג המתקנים שהמשפחה רוצה",
"https://www.dreamworld.co.th/",
],
[
"שיט ערב בצ׳או פראיה",
"שיט בתשלום לאורך הנהר. נקודת העלייה משתנה לפי חברת השיט",
"https://thailand.go.th/public/index.php/guide-book-detail/009-012",
],
["סיור אוכל בצ׳יינהטאון", "סיור טעימות רגלי באזור יאוואראט. מומלץ לברר התאמה לאלרגיות", ""],
["Museum Siam", "מוזיאון אינטראקטיבי באזור העיר העתיקה", "https://www.museumsiam.org/"],
],
hkt: [
["Andamanda Phuket", "פארק מים עם מגלשות ובריכת גלים", "https://www.andamandaphuket.com/"],
["Aquaria Phuket", "אקווריום מקורה ב־Central Phuket", "https://www.aquaria-phuket.com/"],
[
"מפרץ פאנג נגה ואי ג׳יימס בונד",
"יום שיט בין צוקי גיר. חלק מהסיורים משלבים קיאק במערות",
"https://thailand.go.th/public/index.php/faq/faq-t-01-0013",
],
["Carnival Magic", "פארק ערב בקמאלה עם מצעד ומתחמי מופעים. פתוח רק בחלק מימות השבוע, כדאי לבדוק לפני שמזמינים", "https://www.carnivalmagic.fun/"],
["שיט שקיעה מדרום לפוקט", "שיט קטמרן או סירה פרטית. בחרו מסלול לפי ים פתוח ונקודת יציאה", ""],
["סדנת בישול בפוקט", "לומדים להכין כמה מנות תאילנדיות. חלק מהסדנאות משלבות שוק", ""],
],
kbi: [
["שיט ארבעת האיים", "טיול מאו נאנג עם תחנות חוף ושנורקל. בחלק מהתחנות נגבים דמי פארק", ""],
["שיט לאיי הונג", "לגונה, חוף ותצפית, בשיט קבוצתי או בסירה פרטית", ""],
[
"טיפוס בריילי",
"שיעור מודרך על צוקי הגיר. מתאים גם למתחילים אצל מדריך מוסמך",
"https://www.tourismthailand.org/Destinations/Provinces/krabi/344",
],
["קיאקים באו תאלהן", "שיט מודרך בין מנגרובים. המסלול משתנה עם הגאות", ""],
["בריכת האמרלד והמעיינות החמים", "שילוב של הליכה קצרה ועצירת רחצה במחוז קראבי", ""],
["שיט פרטי בשקיעה", "יציאה מאו נאנג או ריילי. בקשו מסלול שמתחשב בגאות ובמצב הים", ""],
],
phi: [
[
"שיט למפרץ מאיה",
"מסלול סירה שכולל לעיתים את לגונת פילה ומפרצים לשנורקל. הכניסה תלויה בכללי הפארק",
"",
"Playa_Maya,_Ko_Phi_Phi,_Tailandia,_2013-08-19,_DD_06.JPG",
],
["לונגטייל פרטי סביב פי פי דון", "בוחרים מסלול לפי השעה, התנאים והתחנות שחשובות לכם", ""],
["צלילה מודרכת בפי פי", "מועדוני צלילה מציעים צלילת היכרות או יציאה לצוללים מוסמכים", ""],
],
lan: [["סיור שנורקל לקו רוק", "יום שיט ושנורקל מדרום לקו לנטה. הפעילות תלויה בעונה ובים", ""]],
sam: [
["שיט לפארק אנג תונג", "סיור יום בין איים, עם תצפית ובחלק מהחבילות גם קיאק", ""],
["שיט לקו מדסום וקו טאן", "טיול סירה מדרום קוסמוי. מסלולים מסוימים משלבים עצירת שנורקל", ""],
["ספארי ג׳יפים בפנים האי", "יום נסיעה בגבעות עם עצירות במפלים ובתצפיות", ""],
[
"שיעור בישול בקוסמוי",
"סדנה מעשית לקארי ומנות מקומיות",
"https://www.tourismthailand.org/Destinations/Provinces/Krabi/360",
],
],
pha: [
["סיור שנורקל סביב קופנגן", "שיט עם עצירות לשחייה במפרצים, בהתאם למצב הים", ""],
["שיעור מואי תאי למתחילים", "אימון בתשלום במועדון מקומי, עם תרגול טכניקה וכושר", ""],
["שנורקל בסיור לקו מא", "בחרו בין סיור מודרך להשכרת ציוד, בהתאם לתנאי הים", ""],
],
tao: [
[
"שיט שנורקל סביב קו טאו",
"יום שיט בין מפרצים, לעיתים עם עצירה בקו ננג יואן",
"",
"Ko_Nang_Yuan_from_Viewpoint.jpg",
],
["צלילת היכרות", "צלילה מודרכת עם מועדון מקומי, בכפוף לגיל ולהתאמה רפואית", ""],
],
cha: [["שיט שנורקל מדרום לקו צ׳אנג", "טיול יום ממזח Bang Bao לאיים הסמוכים לפי מסלול המפעיל", ""]],
cmi: [
[
"Chiang Mai Night Safari",
"סיור מודרך בכלי רכב במתחמי הפארק",
"https://chiangmainightsafari.com/en/info-program/",
],
["סדנת בישול תאילנדי", "שיעור מעשי של חצי יום. בחלק מהסדנאות יש ביקור בשוק", ""],
[
"דוי אינתנון",
"טיול יום להרים, מסלולי טבע, מפלים ופגודות. כדאי לקחת שכבה חמה",
"https://thailand.go.th/public/index.php/faq/faq-t-01-0013",
],
[
"דוי סוטפ עם מדריך",
"סיור במקדש ההר ובתצפית לעיר, עם זמן לעצירה בדרך",
"https://thailand.go.th/public/index.php/faq/faq-t-01-0013",
],
[
"Elephant Nature Park",
"ביקור מודרך המתמקד בתצפית ובטיפול בפילים",
"https://www.elephantnaturepark.org/",
],
["טיול אומגות בצפון", "מסלול מודרך ביער. מפעילים קובעים מגבלות גיל ומשקל", ""],
],
cri: [["המקדש הלבן", "ביקור במתחם Wat Rong Khun, כולל האולם המעוטר וגלריות", "", "Wat_Rong_Khun-001.jpg"]],
pty: [
["מקדש האמת", "סיור במבנה עץ מגולף על קו המים בנאקלואה", "https://sanctuaryoftruthmuseum.com/visit-us/"],
[
"Nong Nooch Tropical Garden",
"גנים מעוצבים בכניסה בתשלום מדרום לפטאיה",
"https://www.nongnoochpattaya.com/",
],
[
"Ramayana Water Park",
"פארק מים מדרום לפטאיה, עם אזורי פעילות למשפחות",
"https://www.ramayanawaterpark.com/",
],
["Khao Kheow Open Zoo", "גן חיות פתוח באזור צ׳ונבורי, מחוץ לעיר", "https://khaokheow.zoothailand.org/"],
["טיול סירה לקו לאן", "אפשר לבחור שיט קצר או חבילת יום עם פעילויות חוף", ""],
],
hua: [["Vana Nava Water Jungle", "פארק מים עם מגלשות ומתחם לילדים", "https://www.vananavahuahin.com/"]],
kol: [["שנורקל ושיט קצר בקו לאן", "טיול יום מפטאיה. ניתן להזמין שיט או שנורקל מספקים מקומיים", ""]],
kan: [
["פארק אראוואן", "מסלול הליכה בין מפלים. הכניסה לפארק בתשלום", ""],
["מוזיאון רכבת תאילנד–בורמה", "מוזיאון היסטורי ליד בית הקברות הצבאי בקנצ׳נבורי", ""],
],
pai: [["המעיינות החמים Tha Pai", "רחצה במתחם טבעי בתשלום בכפוף לכללי האתר", ""]],
ubo: [
["פארק פה טאם", "תצפית למקונג ושביל לאמנות סלע פרהיסטורית. הכניסה לפארק בתשלום", "", "Pha_Taem_bis.jpg"],
],
udo: [
[
"שיט באגם הלוטוסים האדומים",
"שוכרים סירה באגם Nong Han Kumphawapi. התצפית העונתית טובה בדרך כלל בשעות הבוקר",
"",
],
],
ayu: [
[
"הפארק ההיסטורי איותאיה",
"כרטיסי כניסה לחלק מהמקדשים, כולל Wat Mahathat. אפשר לשלב כמה מתחמים ביום",
"",
],
],
sok: [
[
"שיט באגם צ׳או לאן",
"סירת לונגטייל מהסכר, עם עצירות לפי הסיור. אפשר לשלב לינה צפה",
"",
"Cheow_Lan_Lake.jpg",
],
],
lak: [["שיט לאיי סימילן", "טיול יום בסירה עם עצירות לשנורקל. הפארק פתוח עונתית", ""]],
sme: [["שייט לונגטייל סביב קו סמט", "שייט של כמה שעות עם עצירות שנורקל. מזמינים על החוף", ""]],
kud: [["קיאקים ושנורקל בקו קוד", "רוב הריזורטים משכירים קיאקים וציוד שנורקל", ""]],
lip: [["שייט שנורקל לאיי הפארק הלאומי", "חצי יום או יום בלונגטייל לאדאנג, ראווי וקו הין נגאם. מזמינים ברחוב ההליכה", ""]],
yao: [["שייט לאיי הונג ולמפרץ פאנג נגה", "לונגטייל או סירה מהירה מהאי. מזמינים דרך הריזורט", ""]],
skt: [["השכרת אופניים וסיור מודרך בפארק", "אופניים בכניסה לפארק. סיורים מודרכים דרך המלון", ""]],
};
;
const AREAS = {
bkk: {
intro:
"בנגקוק ענקית, והאזור שבוחרים קובע כמה זמן תבלו בפקקים. כדאי לישון קרוב לרכבת העילית (BTS) או לנהר.",
areas: [
{
n: "סיאם ופראטונאם",
photo: { path: "images/areas/bangkok/siam.jpg", height: 640, artist: "Supanut Arunoprayote", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Siam_Paragon_06.23.jpg", licenseUrl: "https://creativecommons.org/licenses/by/4.0" },
d: "לב השופינג: סיאם פרגון, MBK, פלטינום. תחנות BTS מרכזיות וסי לייף בתוך הקניון.",
f: "משפחות, שופינג, ביקור ראשון",
c: "עמוס ורועש, פחות אווירה תאילנדית מקומית.",
},
{
n: "סוקומוויט (אסוק עד תונגלו)",
photo: { path: "images/areas/bangkok/sukhumvit.jpg", height: 450, artist: "Max221B", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bangkok_from_sukhumvit.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "רחוב ארוך לאורך קו ה־BTS עם מבחר עצום של מלונות, מסעדות, ברים וקניונים כמו טרמינל 21 ואמקווטייר.",
f: "זוגות, חברים, מי שרוצה חיי ערב ומסעדות",
c: "האזור סביב נאנה וסוי קאובוי פחות מתאים לילדים.",
},
{
n: "ריברסייד (נהר הצ׳או פראיה)",
photo: { path: "images/areas/bangkok/riverside.jpg", height: 600, artist: "Grendelkhan", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Long_motorboat_on_the_Chao_Phraya_River_in_Bangkok.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "מלונות יוקרה עם נוף לנהר, סירות שמגיעות לארמון ולוואט ארון, ואייקונסיאם.",
f: "זוגות, ירח דבש, מי שמחפש יוקרה ונוף",
c: "מתנהלים הרבה בסירות ובשאטלים של המלון.",
},
{
n: "סילום וסאתון",
photo: { path: "images/areas/bangkok/silom.jpg", height: 579, artist: "Chainwit.", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Sri_Maha_Mariamman_Koyil_Bangkok_%28Wat_Khaek_Silom%29_2019_04.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "מרכז העסקים, פארק לומפיני, שוק לילה בפטפונג ומסעדות טובות. נגיש ב־BTS וב־MRT.",
f: "זוגות, נוסעי עסקים, מי שמחפש מיקום מרכזי ושקט יחסית",
c: "",
},
{
n: "קאו סאן ובאנגלמפו",
photo: { path: "images/areas/bangkok/khao-san.jpg", height: 600, artist: "Mr Bullitt", license: "CC BY 2.5", source: "https://commons.wikimedia.org/wiki/File:Kohsan_Road_Bangkok.JPG", licenseUrl: "https://creativecommons.org/licenses/by/2.5" },
d: "רחוב התרמילאים המפורסם, קרוב לארמון המלכותי ולוואט פו. זול, צעיר ושוקק עד מאוחר.",
f: "צעירים, תרמילאים, תקציב נמוך",
c: "רועש בלילה ואין רכבת עילית קרובה. פחות מתאים למשפחות.",
},
{
n: "צ׳יינה טאון (יאוורט)",
photo: { path: "images/areas/bangkok/chinatown.jpg", height: 446, artist: "Marcin Konsek", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:2016_Bangkok%2C_Dystrykt_Samphanthawong%2C_Ulica_Yaowarat_%2805%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "אוכל רחוב מהטוב בעיר, אווירה אותנטית, קרוב לנהר ולתחנת MRT.",
f: "חובבי אוכל, זוגות, מי שמחפש אופי",
c: "צפוף ורועש.",
},
],
},
hkt: {
intro: "פוקט גדולה, וכל חוף מרגיש אחרת. בוחרים לפי מה שחשוב לכם: חיי לילה, שקט או חוף למשפחה.",
areas: [
{
n: "פאטונג (רחוב בנגלה)",
photo: { path: "images/areas/phuket/patong.jpg", height: 533, artist: "Wolfgang Holzem", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Patong_Beach_%281%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "החוף הכי מפורסם והכי עמוס: רחוב בנגלה, קניון ג׳ונגסילון, מסעדות וברים עד הבוקר.",
f: "צעירים, חברים, מי שרוצה חיי לילה ושופינג",
c: "רועש ועמוס. משפחות עם ילדים קטנים יעדיפו חוף אחר.",
},
{
n: "קארון",
photo: { path: "images/areas/phuket/karon.jpg", height: 601, artist: "กสิณธร ราชโอรส", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Karon_Beach%2CPhuket_%2821%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "חוף ארוך ורחב, רגוע יותר מפאטונג, עם מסעדות ושוק ערב. כרבע שעה נסיעה מפאטונג.",
f: "משפחות, זוגות",
c: "בעונת המונסון יש גלים חזקים. שוחים רק ליד מציל, ולא כשמונף דגל אדום.",
},
{
n: "קאטה וקאטה נוי",
photo: { path: "images/areas/phuket/kata.jpg", height: 600, artist: "ADwarf", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Phuket_-_Kata_Beach_001.jpg" },
d: "מפרץ יפה עם אווירה נינוחה, מסעדות טובות וגלישה בעונה הגשומה.",
f: "משפחות, זוגות",
c: "",
},
{
n: "קמאלה",
photo: { path: "images/areas/phuket/kamala.jpg", height: 450, artist: "Gossipguy", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tha%C3%AFlande_2010_248.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "מפרץ שקט בין פאטונג לסורין, עם פארק הערב קרנבל מג׳יק בסמוך.",
f: "משפחות, זוגות שרוצים שקט",
c: "",
},
{
n: "סורין ובנג טאו (לגונה)",
photo: { path: "images/areas/phuket/bang-tao.jpg", height: 533, artist: "Raita Futo", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Bang_Tao_Beach_%2853667853591%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
d: "אזור היוקרה של פוקט: ריזורטים גדולים, מועדוני חוף ומתחם לגונה.",
f: "זוגות, משפחות, תקציב גבוה",
c: "צריך מונית כמעט לכל יציאה.",
},
{
n: "פוקט טאון (העיר העתיקה)",
photo: { path: "images/areas/phuket/old-town.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Buildings_in_Old_Phuket_Town.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "בתים סינו־פורטוגזיים צבעוניים, בתי קפה, שוק לילה בימי ראשון. זה לא חוף.",
f: "חובבי תרבות ואוכל, לילה אחד או שניים",
c: "כ־20–30 דקות נסיעה לחופים.",
},
{
n: "ראוואי ונאי הרן",
photo: { path: "images/areas/phuket/nai-harn.jpg", height: 533, artist: "Wolfgang Holzem", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Nai_harn_beach_phuket_%2858%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "דרום האי, שקט ומקומי. משם יוצאות סירות לאיים הדרומיים, ונאי הרן הוא אחד החופים היפים באי.",
f: "זוגות, מי שמחפש שקט",
c: "",
},
{
n: "מאי קאו ונאי יאנג",
photo: { path: "images/areas/phuket/mai-khao.jpg", height: 534, artist: "Mikhail Deynekin", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Mai_Khao_Beach_-_panoramio.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "צפון האי, ליד שדה התעופה. חופים ארוכים ושקטים.",
f: "לילה ראשון או אחרון, מי שמחפש שקט",
c: "רחוק מהאטרקציות במרכז ובדרום.",
},
],
},
kbi: {
intro: "בקראבי רוב המטיילים ישנים ליד החוף ולא בעיר. משם יוצאות הסירות לאיים ולריילי.",
areas: [
{
n: "או נאנג",
photo: { path: "images/areas/krabi/ao-nang.jpg", height: 371, artist: "kallerna", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Ao_Nang_beach_panorama_3.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "הבסיס המרכזי: טיילת, מסעדות, חנויות, וסירות לריילי ולאיים יוצאות מהחוף.",
f: "משפחות, זוגות, ביקור ראשון",
c: "החוף עצמו לא היפה באזור. הולכים או מפליגים לחופים הסמוכים.",
},
{
n: "ריילי",
photo: { path: "images/areas/krabi/railay.jpg", height: 479, artist: "kallerna", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Railay_Beach_5.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "חצי אי מוקף צוקים, מגיעים אליו רק בסירה. נופים מהיפים בתאילנד, טיפוס צוקים ושקיעות.",
f: "זוגות, ירח דבש, חובבי טבע",
c: "מעבר המזוודות בסירה. פחות מתאים לעגלות תינוק.",
},
{
n: "קלונג מואנג ותאב קאק",
photo: { path: "images/areas/krabi/klong-muang.jpg", height: 450, artist: "Stefan Fussan", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tubkaek_Beach_SF0001.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "חופים שקטים צפונית לאו נאנג עם ריזורטים גדולים ונוף לאיים.",
f: "זוגות ומשפחות שרוצים ריזורט ושקט",
c: "צריך הסעה לכל יציאה.",
},
{
n: "נופארט תארה",
photo: { path: "images/areas/krabi/nopparat-thara.jpg", height: 451, artist: "Marcin Konsek", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:2016_Prowincja_Krabi%2C_Pla%C5%BCa_Nopparat_Thara_%2802%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "חוף רחב ורגוע ליד או נאנג, עם נמל הסירות לאיים.",
f: "משפחות, מי שרוצה שקט קרוב למרכז",
c: "",
},
{
n: "קראבי טאון",
photo: { path: "images/areas/krabi/krabi-town.jpg", height: 533, artist: "kallerna", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Krabi_town_1.JPG", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "העיר עצמה: שוק לילה, אוכל מקומי ומחירים נמוכים.",
f: "תקציב נמוך, לילת מעבר",
c: "רחוקה מהחופים.",
},
],
},
phi: {
intro: "קו פי פי דון הוא אי קטן בלי כבישים. ישנים בכפר או בחוף מרוחק שמגיעים אליו בסירה.",
areas: [
{
n: "טון סאי (הכפר)",
photo: { path: "images/areas/koh-phi-phi/tonsai.jpg", height: 600, artist: "Yuriy Surov", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Thailand%2C_Phi-Phi%2C_Tonsai_Bay_-_panoramio.jpg", licenseUrl: "https://creativecommons.org/licenses/by/3.0" },
d: "המרכז של האי: נמל המעבורות, מסעדות, חנויות ואטרקציות. הכול בהליכה.",
f: "צעירים, זוגות, שהות קצרה",
c: "רועש בלילה.",
},
{
n: "לו דאלום",
photo: { path: "images/areas/koh-phi-phi/loh-dalum.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Loh_Dalum_Bay%2C_Ko_Phi_Phi_Don.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "המפרץ של מסיבות החוף, עם מופעי אש ומוזיקה עד מאוחר.",
f: "צעירים וחברים שבאים לחגוג",
c: "לא מתאים למי שרוצה לישון מוקדם.",
},
{
n: "לונג ביץ׳",
d: "חוף יפה ושקט יותר, 20 דקות הליכה או סירה קצרה מהכפר.",
f: "זוגות, משפחות",
c: "",
},
{
n: "צפון האי (לאם טונג ולו בגאו)",
photo: { path: "images/areas/koh-phi-phi/laem-tong.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Laemtong_Beach.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "ריזורטים מבודדים על חופים לבנים, מגיעים בסירה.",
f: "ירח דבש, מי שרוצה שקט מוחלט",
c: "יציאה לכפר רק בסירה.",
},
],
},
lan: {
intro: "קו לנטה רגוע ומשפחתי, עם חופים ארוכים לאורך החוף המערבי.",
areas: [
{
n: "קלונג דאו",
photo: { path: "images/areas/koh-lanta/klong-dao-a.jpg", height: 449, artist: "Vaclav Zrno", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Lanta_Island_resort_-_panoramio.jpg", licenseUrl: "https://creativecommons.org/licenses/by/3.0" },
d: "החוף הכי מתאים למשפחות: מים רדודים יחסית, מסעדות על החול ושקיעות.",
f: "משפחות, זוגות",
c: "",
},
{
n: "לונג ביץ׳ (פרה אה)",
photo: { path: "images/areas/koh-lanta/phra-ae.jpg", height: 531, artist: "Владимир Е", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Long_Beach_-_Had_Phra_Ae_-_panoramio.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "חוף ארוך ומרכזי, מלונות בכל רמה ומסעדות.",
f: "זוגות, משפחות, חברים",
c: "",
},
{
n: "קלונג קונג וקלונג ניין",
photo: { path: "images/areas/koh-lanta/klong-nin.jpg", height: 511, artist: "Stefan Fussan", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Klong_Nin_Beach_-_0001.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "אווירה צעירה ונינוחה, ברים קטנים על החוף.",
f: "צעירים, זוגות",
c: "",
},
{
n: "דרום האי (קנטיאנג ביי)",
photo: { path: "images/areas/koh-lanta/kantiang-pano.jpg", height: 450, artist: "Lamacchiacosta", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kan_tiang_beach_panorama.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "מפרץ יפה ומבודד עם ריזורטים יוקרתיים.",
f: "ירח דבש, מי שרוצה שקט",
c: "רחוק מהמסעדות בצפון האי.",
},
],
},
sam: {
intro: "קוסמוי מתאים כמעט לכל סוג נוסע. החוף המזרחי ערני יותר, והצפון והמערב שקטים.",
areas: [
{
n: "צ׳אוונג",
photo: { path: "images/areas/koh-samui/chaweng.jpg", height: 600, artist: "Jacques Herremans", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Chaweng-beach_koh_Samui.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "החוף הכי מפורסם והכי ערני: מסעדות, שופינג, ברים וקניון סנטרל.",
f: "זוגות, חברים, משפחות שרוצות הכול קרוב",
c: "רועש באזור הרחוב הראשי.",
},
{
n: "למאי",
photo: { path: "images/areas/koh-samui/lamai.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Lamai_Beach_1.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "דרומית לצ׳אוונג, רגוע יותר, עם חוף יפה וסלעי הסבא והסבתא (הין טה והין יאי).",
f: "משפחות, זוגות",
c: "",
},
{
n: "בופוט (כפר הדייגים)",
photo: { path: "images/areas/koh-samui/bophut.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bophut_Beach_01.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "רחוב עתיק עם אופי, מסעדות על המים, ושוק רחוב בימי שישי.",
f: "זוגות, משפחות",
c: "החוף פחות טוב לשחייה.",
},
{
n: "צ׳ונג מון וביג בודהה",
photo: { path: "images/areas/koh-samui/choeng-mon.jpg", height: 450, artist: "Damian Moore", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Choeng_Mon_Beach%2C_Koh_Samui_%2827451662213%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0" },
d: "חופים קטנים ויפים בצפון־מזרח, ריזורטים טובים, קרוב לשדה התעופה ולסירות לקופנגן.",
f: "משפחות, זוגות, יוקרה",
c: "",
},
{
n: "מאנאם ובופוט המערבי",
photo: { path: "images/areas/koh-samui/maenam.jpg", height: 450, artist: "Fabio Achilli", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Maenam_Beach%2C_Koh_Samui_%2848107481886%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
d: "החוף הצפוני: שקט, נוף לקופנגן.",
f: "זוגות שרוצים שקט",
c: "רחוק יותר מחיי הלילה.",
},
{
n: "ליפה נוי (מערב)",
photo: { path: "images/areas/koh-samui/lipa-noi-beach.jpg", height: 600, artist: "Kim Carter", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Beach%2C_Lipa_Noi%2C_Koh_Samui%2C_Thailand_-_panoramio.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "שקיעות, מים רגועים וחוף שקט.",
f: "משפחות עם ילדים קטנים, זוגות",
c: "רחוק מהמסעדות והשופינג.",
},
],
},
pha: {
intro: "קופנגן הוא לא רק מסיבת הירח המלא. כל צד של האי מרגיש אחרת.",
areas: [
{
n: "האד רין",
photo: { path: "images/areas/koh-phangan/haad-rin.jpg", height: 600, artist: "Fabio Achilli", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Koh_Phangan%2C_Haad_Rin_Sunrise_Beach_%286218383888%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
d: "חוף מסיבת הירח המלא.",
f: "צעירים שבאים למסיבות",
c: "בתאריכי המסיבה המחירים קופצים ושרוצים שקט צריכים להתרחק.",
},
{
n: "תונג סאלה",
photo: { path: "images/areas/koh-phangan/thong-sala.jpg", height: 531, artist: "Manfred Werner (Tsui)", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Koh_Phangan-Thong_Sala2003.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "נמל המעבורות והמרכז: שוק אוכל, חנויות ונוחות.",
f: "שהות קצרה, נוחות",
c: "החוף פחות יפה.",
},
{
n: "סרי טאנו והאד יאו (מערב)",
photo: { path: "images/areas/koh-phangan/haad-yao.jpg", height: 451, artist: "Renek78", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Haad_Yao%2C_Ko_Phangan_in_2023_1.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "שקיעות, יוגה ומרכזי בריאות, אווירה רגועה.",
f: "זוגות, מי שמחפש רוגע",
c: "",
},
{
n: "צ׳אלוקלום ובוטל ביץ׳ (צפון)",
photo: { path: "images/areas/koh-phangan/bottle-beach.jpg", height: 436, artist: "Fabio Achilli", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Koh_Phangan%2C_Bottle_Beach_%286217794395%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
d: "כפר דייגים וחופים שקטים.",
f: "משפחות, זוגות",
c: "רחוק מהנמל ומהמסיבות.",
},
{
n: "טונג נאי פאן",
photo: { path: "images/areas/koh-phangan/thong-nai-pan.jpg", height: 450, artist: "Mmarkin", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BB%D0%B8%D0%B2_Thong_Nai_Pan.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "מפרץ כפול ויפה בצפון־מזרח עם ריזורטים יוקרתיים.",
f: "ירח דבש, משפחות, תקציב גבוה",
c: "דרך מתפתלת ומבודד יחסית.",
},
],
},
tao: {
intro: "קו טאו הוא אי צלילה קטן. כמעט כל מקום נגיש תוך דקות.",
areas: [
{
n: "סאיירי",
photo: { path: "images/areas/koh-tao/sairee.jpg", height: 450, artist: "Fabio Achilli", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Sairee_Beach%2C_Koh_Tao_%2848114229343%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
d: "החוף המרכזי: מועדוני צלילה, מסעדות, ברים ושקיעות.",
f: "צעירים, צוללים, זוגות",
c: "",
},
{ n: "מאי האד", photo: { path: "images/areas/koh-tao/mae-haad.jpg", height: 450, artist: "Fabio Achilli", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Mae_Haad_Bay%2C_Koh_Tao_%2848109233033%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" }, d: "הנמל, קרוב לכול.", f: "שהות קצרה", c: "" },
{ n: "צ׳אלוק באן קאו (דרום)", photo: { path: "images/areas/koh-tao/chalok-baan-kao.jpg", height: 450, artist: "Fabio Achilli", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Chalok_Baan_Kao_Bay%2C_Koh_Tao_%2848109490868%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" }, d: "מפרץ רגוע עם שנורקל טוב ומועדוני צלילה.", f: "זוגות, משפחות", c: "" },
{
n: "קו ננג יואן",
photo: { path: "images/areas/koh-tao/nang-yuan.jpg", height: 536, artist: "Benedict Quirbach", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Nang_Yuan_%C3%9Cbersicht.JPG" },
d: "אי קטן ומפורסם צמוד לקו טאו, עם ריזורט אחד.",
f: "חוויה של לילה מיוחד",
c: "רוב המטיילים מגיעים לביקור של כמה שעות בסירה מקו טאו.",
},
],
},
cha: {
intro: "קו צ׳אנג ירוק והררי. החופים נמצאים לאורך החוף המערבי.",
areas: [
{ n: "ווייט סנד ביץ׳", photo: { path: "images/guides/koh-chang/white-sand-dusk-c.jpg", height: 600, artist: "Slyronit", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Dusk_at_White_Sand_Beach%2C_Koh_Chang_3.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "החוף הכי מפותח: מסעדות, חנויות וחיי ערב.", f: "זוגות, חברים", c: "" },
{ n: "קלונג פראו", photo: { path: "images/areas/koh-chang/klong-prao.jpg", height: 533, artist: "Vyacheslav Argenberg", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Klong_Prao_Beach%2C_west_coast_of_Ko_Chang_Island%2C_Thailand.jpg", licenseUrl: "https://creativecommons.org/licenses/by/4.0" }, d: "חוף רחב ורגוע עם ריזורטים, קרוב למפל קלונג פלו.", f: "משפחות", c: "" },
{ n: "קאי באה", photo: { path: "images/areas/koh-chang/kai-bae.jpg", height: 509, artist: "kallerna", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kai_Bae_viewpoint.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "חוף יפה ונינוח עם נוף לאיים הקטנים.", f: "זוגות, משפחות", c: "" },
{ n: "לונלי ביץ׳", photo: { path: "images/areas/koh-chang/lonely-b.jpg", height: 600, artist: "Minnullins", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Lonely.JPG", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }, d: "אווירה צעירה וזולה.", f: "צעירים ותרמילאים", c: "" },
{
n: "באנג באו",
photo: { path: "images/areas/koh-chang/bang-bao.jpg", height: 528, artist: "kallerna", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bang_Bao_pier_5.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "כפר דייגים על כלונסאות בדרום האי.",
f: "מי שמחפש אופי ושקט",
c: "רחוק מהחופים המרכזיים.",
},
],
},
cmi: {
intro: "בצ׳יאנג מאי בוחרים בין העיר העתיקה, השכונות הטרנדיות והטבע מחוץ לעיר.",
areas: [
{
n: "העיר העתיקה",
photo: { path: "images/areas/chiang-mai/old-city.jpg", height: 424, artist: "Jakub Hałun", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:20171105_Tha_Phae_Gate_Chiang_Mai_9784_DxO.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "בתוך החומה: מקדשים, שוק הרחוב של יום ראשון, הכול בהליכה.",
f: "ביקור ראשון, משפחות, זוגות",
c: "",
},
{ n: "נימאן", photo: { path: "images/areas/chiang-mai/nimman.jpg", height: 600, artist: "F.Borromini", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:One_Nimman.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "שכונה טרנדית: בתי קפה, מסעדות, גלריות וקניון מאיה.", f: "צעירים, זוגות", c: "" },
{
n: "בזאר הלילה והנהר",
photo: { path: "images/areas/chiang-mai/night-bazaar.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Chiang_Mai_Night_Bazaar_in_2018.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "שוק הלילה, מלונות גדולים ומלונות יוקרה על נהר הפינג.",
f: "משפחות, שופינג, יוקרה",
c: "",
},
{
n: "מאה רים והכפרים",
photo: { path: "images/areas/chiang-mai/mae-rim.jpg", height: 600, artist: "VN.NguyenDucDuy", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:View_of_Mae_Sa_Valley%2C_Chiang_Mai%2C_Thailand.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "טבע, ריזורטים בין שדות אורז, קרוב לאטרקציות ופארקי הטבע.",
f: "משפחות, זוגות שרוצים טבע",
c: "צריך רכב או נהג.",
},
],
},
cri: {
intro: "צ׳יאנג ראי קטנה ורגועה. רוב המטיילים ישנים במרכז או ליד הנהר.",
areas: [
{ n: "מרכז העיר ומגדל השעון", photo: { path: "images/areas/chiang-rai/clock-tower-day.jpg", height: 601, artist: "Index Librorum Permissorum", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Chiang_Rai_Clock_Tower_2018-05-23.jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }, d: "שוק הלילה, מסעדות ומיקום נוח לסיורים.", f: "כולם", c: "" },
{
n: "גדת נהר הקוק",
photo: { path: "images/areas/chiang-rai/kok-river.jpg", height: 533, artist: "Vyacheslav Argenberg", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Kok_river_near_Chiang_Rai_%282007-02-381%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
d: "ריזורטים שקטים עם גינות ובריכות.",
f: "משפחות, זוגות",
c: "צריך מונית למרכז.",
},
{
n: "משולש הזהב (צ׳יאנג סאן)",
photo: { path: "images/areas/chiang-rai/golden-triangle.jpg", height: 533, artist: "Gerd Eichmann", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Golden_Triangle-Phra_Chiang_Saen_Si_Phaendin-06-gje.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "ריזורטים מבודדים מעל המקום שבו נפגשים תאילנד, לאוס ומיאנמר.",
f: "ירח דבש, חובבי טבע",
c: "כשעה נסיעה מהעיר.",
},
],
},
pty: {
intro: "פטאיה מגוונת מאוד. ההבדל בין האזורים גדול, במיוחד למשפחות.",
areas: [
{
n: "מרכז פטאיה ווקינג סטריט",
photo: { path: "images/areas/pattaya/pattaya-beach.jpg", height: 600, artist: "Slyronit", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Pattaya_beach_03.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "חיי לילה, קניונים ושוקי ערב.",
f: "חברים, מי שרוצה חיי לילה",
c: "לא מתאים למשפחות עם ילדים.",
},
{ n: "ג׳ומטיין", photo: { path: "images/areas/pattaya/jomtien.jpg", height: 449, artist: "Pescov", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Jomtien_Beach_1.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "חוף ארוך ורגוע יותר, מלונות משפחתיים ושוק לילה.", f: "משפחות, זוגות", c: "" },
{ n: "נאקלואה ווונג אמט (צפון)", photo: { path: "images/areas/pattaya/wong-amat.jpg", height: 600, artist: "Георгий Долгопский", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Wong_Amat_Beach_%281%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "שקט ומשפחתי, ליד מקדש האמת.", f: "משפחות, זוגות", c: "" },
{ n: "פראטמנק", photo: { path: "images/areas/pattaya/pratumnak.jpg", height: 533, artist: "ICOLEF", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Colline_de_Khao_Phra_Tamnak%2C_Pattaya_%282016%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "בין המרכז לג׳ומטיין, עם תצפית ומלונות על הגבעה.", f: "זוגות, משפחות", c: "" },
],
},
hua: {
intro: "הואה הין היא עיר חוף משפחתית ונינוחה, לא רחוקה מבנגקוק.",
areas: [
{ n: "מרכז העיר ושוק הלילה", photo: { path: "images/guides/hua-hin/night-market.jpg", height: 600, artist: "Slyronit", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Hua_Hin_Night_Market_01.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "מסעדות, שוק לילה ומלונות במרחק הליכה.", f: "זוגות, משפחות", c: "" },
{ n: "ריזורטים על החוף", photo: { path: "images/areas/hua-hin/beach.jpg", height: 602, artist: "Elmschrat", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:02_Hua_Hin_Beach.jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }, d: "ריזורטים גדולים לאורך החוף, חלקם עם פארק מים.", f: "משפחות", c: "" },
{ n: "קאו טאקיאב (דרום)", photo: { path: "images/areas/hua-hin/khao-takiab-hill.jpg", height: 533, artist: "rudy.rijen Dav", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Khao_Takiap_-_Hua_hin_Thailand_-_panoramio_%281%29.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" }, d: "שקט, עם תצפית ומקדש על הגבעה.", f: "זוגות, מי שרוצה שקט", c: "" },
{
n: "צ׳ה־אם (צפון)",
photo: { path: "images/areas/hua-hin/cha-am.jpg", height: 600, artist: "Slyronit", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Cha-Am_Beach_10.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "חוף רגוע ומשפחתי, פופולרי בקרב תאילנדים.",
f: "משפחות",
c: "כ־25 דקות נסיעה מהואה הין.",
},
],
},
kol: {
intro: "רוב המטיילים מגיעים לקו לאן לביקור יומי מפטאיה בסירה.",
areas: [
{
n: "נא באן",
d: "הכפר והנמל, המרכז הראשי של האי.",
f: "מי שרוצה לילה על האי",
c: "מבחר גדול של בתי הארחה וריזורטים קטנים, ומעט מלונות גדולים.",
},
{
n: "ביקור יומי מפטאיה",
photo: { path: "images/areas/koh-larn/tawaen.jpg", height: 533, artist: "Supanut Arunoprayote", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tawaen_Beach%2C_Ko_Lan.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "יוצאים מנמל באלי הא׳י ומגיעים לחוף טאוואן או לחופים השקטים יותר.",
f: "כולם",
c: "",
},
],
},
kan: {
intro: "קנצ׳נבורי משלבת היסטוריה וטבע. רבים ישנים על הנהר.",
areas: [
{ n: "על נהר הקוואי", photo: { path: "images/guides/kanchanaburi/river-kwai.jpg", height: 450, artist: "David McKelvey from Brisbane, Australia", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Houseboats,_Khwae_Yai_River,_Kanchanaburi,_Thailand_(6969120070).jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" }, d: "מלונות ובתים צפים על הנהר, קרוב לגשר המפורסם.", f: "זוגות, משפחות", c: "" },
{
n: "סאי יוק ואראוואן",
photo: { path: "images/guides/kanchanaburi/erawan.jpg", height: 535, artist: "FearOfMusic", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Erawan_Falls_4.JPG", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
d: "ריזורטים בטבע, קרוב לפארק אראוואן ולמפלים.",
f: "חובבי טבע, משפחות",
c: "רחוק מהעיר.",
},
],
},
pai: {
intro: "פאי היא עיירה הררית קטנה. בוחרים בין המרכז לעמק.",
areas: [
{ n: "מרכז פאי", photo: { path: "images/guides/pai/walking-street.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Pai_Walking_Street_1.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "רחוב השוק, מסעדות וברים, הכול בהליכה.", f: "צעירים, זוגות", c: "" },
{
n: "העמק",
photo: { path: "images/guides/pai/bamboo-bridge.jpg", height: 625, artist: "Eerin25", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Rice_paddy_in_Thailand_%28Boon_Kho_Ku_Sui_Bridge%29.jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
d: "בונגלוס וריזורטים קטנים בין שדות, שקט ונוף הרים.",
f: "זוגות, משפחות",
c: "צריך קטנוע או הסעה.",
},
],
},
ubo: {
intro: "אובון ראצ׳תאני היא עיר בדרך לפארקים של איסאן.",
areas: [
{ n: "מרכז העיר", photo: { path: "images/areas/ubon-ratchathani/city-pillar.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Ubon_Ratchathani_City_Pillar_Shrine.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "מלונות נוחים, מסעדות ושוק לילה.", f: "כולם", c: "" },
{ n: "קונג צ׳יאם", photo: { path: "images/guides/ubon-ratchathani/khong-chiam.jpg", height: 480, artist: "Oatz", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Mekong_River_in_Khong_Chiam.jpg" }, d: "עיירה על נהר המקונג, קרוב לפארק פא טאם.", f: "חובבי טבע", c: "מספר מצומצם של בתי הארחה קטנים וריזורטים על הנהר." },
],
},
udo: {
intro: "אודון תאני היא עיר מרכזית באיסאן.",
areas: [
{ n: "מרכז העיר", photo: { path: "images/areas/udon-thani/city-pillar.jpg", height: 535, artist: "Stefan Fussan", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Udon_Thani_-_The_City_Pillar_Shrine_-_0002.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" }, d: "מלונות ליד הקניונים ושוק הלילה.", f: "כולם", c: "" },
{
n: "בסיס לאגם הלוטוס האדום",
photo: { path: "images/guides/udon-thani/red-lotus-lake.jpg", height: 600, artist: "ToeHA", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Red_Lotus_Lake,_Thailand.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "יוצאים מהעיר לביקור באגם, בעונת הפריחה.",
f: "חובבי טבע וצילום",
c: "עונת ביקור מומלצת לפריחה: דצמבר עד פברואר, בשעות הבוקר.",
},
],
},
ayu: {
intro: "רבים מגיעים לאיותאיה לביקור יומי מבנגקוק, אבל לילה אחד מאפשר לראות את החורבות מוארות.",
areas: [
{ n: "האי ההיסטורי", photo: { path: "images/guides/ayutthaya/historical-park.jpg", height: 533, artist: "Evilarry", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Ayutthaya_Thailand_2004.jpg" }, d: "בתוך העיר העתיקה, ליד החורבות.", f: "חובבי היסטוריה, זוגות", c: "" },
{ n: "על הנהר", photo: { path: "images/guides/ayutthaya/ayutthaya.jpg", height: 533, artist: "© Vyacheslav Argenberg", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Wat_Chaiwatthanaram_2,_Ayutthaya,_Thailand.jpg", licenseUrl: "https://creativecommons.org/licenses/by/4.0" }, d: "מלונות עם נוף לנהר ולמקדשים.", f: "זוגות, משפחות", c: "" },
],
},
sok: {
intro: "בקאו סוק ישנים בתוך הג׳ונגל או על האגם.",
areas: [
{ n: "ליד כניסת הפארק", photo: { path: "images/areas/khao-sok/park-entrance.jpg", height: 600, artist: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Khao_Sok_National_Park_entrance.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" }, d: "בונגלוס וריזורטים בתוך הג׳ונגל.", f: "משפחות, זוגות, חובבי טבע", c: "" },
{
n: "על אגם צ׳יאו לאן",
photo: { path: "images/guides/khao-sok/floating-bungalows.jpg", height: 534, artist: "Aleksandra B.", license: "Unsplash", source: "https://unsplash.com/photos/a-row-of-huts-sitting-on-top-of-a-body-of-water-MHLvBB08GkA", licenseUrl: "https://unsplash.com/license" },
d: "בתים צפים על האגם לחוויה של לילה.",
f: "מי שמחפש חוויה ייחודית",
c: "תנאים בסיסיים יחסית.",
},
],
},
lak: {
intro: "קאו לאק נמצאת כשעה צפונית לנמל התעופה של פוקט. חופים ארוכים ושקטים וריזורטים גדולים.",
areas: [
{
n: "נאנג טונג",
d: "המרכז: מסעדות, חנויות ומלונות במרחק הליכה מהחוף.",
f: "זוגות, משפחות, ביקור ראשון",
c: "",
},
{ n: "באנג ניאנג", photo: { path: "images/areas/khao-lak/bang-niang.jpg", height: 600, artist: "Bjoertvedt", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:KhaoLak05.jpg", licenseUrl: "https://creativecommons.org/licenses/by/3.0" }, d: "צפונית לנאנג טונג, רגוע יותר, עם שוק ערב.", f: "משפחות, זוגות", c: "" },
{ n: "קוק קאק", d: "חוף ארוך ושקט עם ריזורטים גדולים.", f: "משפחות, זוגות שרוצים שקט", c: "" },
{
n: "פקרנג ובאנג סאק",
photo: { path: "images/areas/khao-lak/pakarang.jpg", height: 450, artist: "WizardofWisdom", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Pakarang_Beach.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
d: "הצפון: ריזורטים מבודדים ושקט מוחלט.",
f: "ירח דבש, יוקרה",
c: "רחוק מהמסעדות.",
},
],
},
sme: {
intro: "קו סמט קטן, אבל הבחירה איפה לישון קובעת את האווירה: צפון עמוס ותוסס, דרום ומערב שקטים.",
areas: [
{ n: "חוף סאי קאו", d: "החוף הגדול, קרוב למזח. מסעדות, ברים ומופעי אש בערב.", f: "חברים, מי שרוצה פעילות", c: "" },
{ n: "אאו פאי ואאו פוטסה", d: "חופים קטנים ממש דרומית לסאי קאו. קרוב לפעילות, שקט יותר בלילה.", f: "זוגות, משפחות", c: "" },
{ n: "מפרץ וונג דואן", d: "מפרץ רחב עם ריזורטים ומסעדות, מים רדודים.", f: "משפחות, זוגות", c: "" },
{ n: "אאו פראו", d: "המפרץ המערבי היחיד: ריזורטים איכותיים ושקיעה.", f: "זוגות, ירח דבש", c: "המלונות היקרים באי" },
{ n: "דרום האי (אאו וואי)", d: "מפרצים מבודדים עם ריזורט אחד או שניים בכל אחד.", f: "מי שרוצה שקט מוחלט", c: "רחוק מהמזח, הסעה יקרה יחסית" },
],
},
kud: {
intro: "בקו קוד כמעט כל ריזורט יושב על חוף משלו. בוחרים לפי החוף, לא לפי המרחק ממרכז, כי אין מרכז.",
areas: [
{ n: "קלונג צ׳או", d: "החוף המרכזי, עם הכפר, המפל ורוב המסעדות שמחוץ לריזורטים.", f: "ביקור ראשון, משפחות", c: "" },
{ n: "באנג באו", d: "מפרץ קטן ומוגן עם מים צלולים ומזח עץ.", f: "זוגות, שנורקל", c: "" },
{ n: "אאו נוי ואאו טאפאו", d: "חופים שקטים בצפון־מערב האי.", f: "זוגות, מי שרוצה שקט", c: "" },
{ n: "אאו פראו ודרום האי", d: "חופים מרוחקים עם ריזורטים בודדים.", f: "שקט מוחלט", c: "רחוק מהכול; תלויים בריזורט" },
],
},
lip: {
intro: "האי קטן ואפשר ללכת מכל חוף לכל חוף, אבל האווירה שונה: פטאיה תוסס, סאנרייז רגוע, סאנסט מבודד.",
areas: [
{ n: "חוף פטאיה", d: "החוף המרכזי, שאליו מגיעות הסירות. מסעדות, ברים וסוכנויות.", f: "חברים, ביקור ראשון", c: "רועש יותר בערב" },
{ n: "חוף סאנרייז", d: "חוף ארוך בצד המזרחי, שנורקל מהחוף וריזורטים טובים.", f: "זוגות, משפחות", c: "" },
{ n: "חוף סאנסט", d: "חוף קטן בצד המערבי, מעט מלונות ושקיעה.", f: "זוגות, שקט", c: "הליכה לרחוב ההליכה" },
{ n: "פנים האי ורחוב ההליכה", d: "מלונות קטנים וזולים יותר, במרחק הליכה מכל החופים.", f: "תקציב", c: "בלי חוף צמוד" },
],
},
yao: {
intro: "רוב הריזורטים בקו יאו נוי נמצאים בצד המזרחי, מול צוקי המפרץ. הצד המערבי הוא הכפר והמזח.",
areas: [
{ n: "חוף פאסאי ואזור קלונג ג׳ארק", d: "החוף הנגיש והפופולרי, עם מסעדות קטנות וריזורטים בטווח מחירים רחב.", f: "משפחות, זוגות", c: "" },
{ n: "צפון־מזרח האי", d: "ריזורטים מבודדים עם נוף למפרץ, כולל היוקרתיים באי.", f: "זוגות, ירח דבש", c: "מרוחק, תלויים בריזורט" },
{ n: "הכפר ומזח מאנו", d: "בתי הארחה פשוטים ליד המזח והשוק.", f: "תקציב, עצירה קצרה", c: "בלי חוף רחצה" },
{ n: "קו יאו יאי", d: "האי השכן והגדול, עם ריזורטים גדולים יותר וחופים ארוכים.", f: "משפחות, מי שרוצה ריזורט גדול", c: "סירה נפרדת" },
],
},
skt: {
intro: "ישנים או ליד הפארק ההיסטורי (העיר העתיקה) או בעיר החדשה, 12 ק״מ משם. למי שבא בשביל הפארק, העיר העתיקה נוחה יותר.",
areas: [
{ n: "ליד הפארק ההיסטורי", d: "ריזורטים ובתי הארחה בין שדות אורז, במרחק אופניים מהכניסה לפארק.", f: "כולם, במיוחד מי שרוצה להתחיל מוקדם", c: "מעט מסעדות בערב" },
{ n: "העיר החדשה", d: "מלונות עירוניים, שוק לילה ומסעדות. סונגטאו לפארק.", f: "תקציב, מי שרוצה חיים בערב", c: "12 ק״מ מהפארק" },
],
},
};
;
const GUIDES = {"bkk":{},"hkt":{},"kbi":{},"phi":{},"lan":{"p":[["הפארק הלאומי מו קו לנטה","קצה האי הדרומי, עם מגדלור, חוף ושביל טבע קצר."],["שייט ארבעת האיים","שנורקל, חופים ומערת האמרלד בקו מוק."],["קו רוק","שני איים עם מים צלולים במיוחד, מתאים לשנורקל."]]},"sam":{},"pha":{},"tao":{"p":[["קו ננג יואן","שלושה איים קטנים שמחוברים בלשון חול, עם תצפית מפורסמת."],["תצפית ג׳ון סוואן","תצפית על שני מפרצים בדרום האי. העלייה קצרה ותלולה."],["צלילה","קו טאו הוא אחד המקומות הפופולריים בעולם להוצאת רישיון צלילה."],["שייט סביב האי","שנורקל בכמה מפרצים ועצירה בקו ננג יואן."]]},"cha":{"p":[["מפל קלונג פלו","המפל המוכר באי, בתוך הפארק הלאומי. הולכים אליו בשביל קצר ביער, ואפשר לטבול בבריכה."],["קיאקים במנגרובים","שיט קיאק שקט באזור סלאק פט."],["שייט שנורקל לאיים בדרום","שייט יום לאיי קו רנג וקו וואי, עם מים צלולים."]]},"cmi":{},"cri":{"p":[["המקדש הלבן","ואט רונג קון, מקדש לבן כולו שעיצב האמן צ׳לרמצ׳אי קוסיטפיפאט. האתר המוכר ביותר בעיר."],["הבית השחור (באן דאם)","מוזיאון של אמן תאילנדי, עם מבנים כהים ויצירות מעץ."]]},"pty":{},"hua":{"p":[["ארמון מריגדאיוואן","ארמון קיץ מעץ על החוף, בין צ׳ה אם להואה הין. פתוח למבקרים בימי שישי עד ראשון, וחלק מהמבנים בשיפוץ."],["פארק המים ואנה נאווה","פארק מים גדול בעיר."],["מערת פראיה נקון","מערה עם ביתן מלכותי שאור השמש נכנס אליו מלמעלה, בפארק סאם רוי יוד."],["הפארק הלאומי קאנג קראצ׳אן","הפארק הלאומי הגדול בתאילנד, עם טבע וציפורים."]]},"kol":{"p":[["ספורט ימי","בחופים הגדולים יש בננה בוט, פאראסייל ושנורקל."]]},"kan":{"p":[["מפלי אראוואן","שבע מדרגות של מפלים ובריכות בצבע טורקיז, בפארק לאומי. אפשר לטבול בבריכות."],["מוזיאון מסילת תאילנד–בורמה","מוזיאון שמסביר את סיפור המסילה."],["רכבת מסילת המוות","נסיעה ברכבת על המסילה ההיסטורית, כולל גשר העץ בוואנג פו."],["שיט ברפסודה על הנהר","שיט רגוע בנהר הקוואי."],["הפארק הלאומי סאי יוק","פארק עם מפלים ונהר."]]},"pai":{"p":[["המעיינות החמים טה פאי","מעיינות חמים טבעיים בתוך פארק."],["מערת לוד","מערה גדולה עם נהר, שעוברים בה ברפסודה."]]},"ubo":{"p":[["פארק פה טאם","צוק מעל המקונג, עם ציורי סלע פרהיסטוריים ותצפית אל לאוס."]]},"udo":{"p":[["באן צ׳יאנג","אתר ארכאולוגי מתקופת הברונזה ואתר מורשת עולמית, עם מוזיאון וכלי חרס מעוטרים באדום."],["אגם הלוטוס האדום","אגם שמתכסה בפרחי לוטוס ורודים בחורף. שטים בו בסירה בשעות הבוקר."],["פארק פו פראבאט","תצורות סלע מיוחדות ושרידי ציורי קיר עתיקים."]]},"ayu":{"p":[["וואט מהאטאט","המקדש שבו ראש בודהה מאבן לכוד בין שורשי עץ."],["וואט פרה סי סאנפט","שלוש צ׳די גדולות בשורה, שהיו חלק ממתחם הארמון המלכותי."],["וואט צ׳איוואטנאראם","מקדש על גדת הנהר, יפה במיוחד בשקיעה."],["ארמון באנג פה אין","ארמון קיץ מלכותי עם גנים, דרומית לעיר."],["שיט בנהר בשקיעה","שיט סביב העיר העתיקה."]]},"sok":{"p":[["אגם צ׳או לאן","אגם גדול מוקף צוקי גיר שעולים מתוך המים. שטים בו בסירה ארוכת זנב."],["יער קאו סוק","יער גשם עתיק, עם שבילי הליכה, מפלים וקופים."],["שיט קאנו בנהר סוק","שיט שקט בנהר עם קופים וציפורים."],["אבובים בנהר","שייט באבובים במים רגועים."]]},"lak":{},"sme":{"p":[["שייט סביב האי","סירות לונגטייל ושנורקל קצר."]]},"kud":{"p":[["קיאקים בנהר קלונג צ׳או","שיט רגוע בין מנגרובים."]]},"lip":{"p":[["שייט לונגטייל לאיים","חצי יום או יום עם עצירות שנורקל."]]},"yao":{"p":[["שייט לאיי הונג","לגונות וצוקי גיר במפרץ פאנג נגה, קרוב מאוד לאי."],["שייט לונגטייל פרטי","איי הונג או מפרץ פאנג נגה בשקיעה."]]},"skt":{"p":[["מופע האור והקול","בעונה ובפסטיבלים יש מופעי תאורה בין החורבות."]]}};
const GUIDE_PHOTOS = {"bkk":{"t":{"הארמון המלכותי ומקדש הבודהה מאמרלד":{"path":"images/guides/bangkok/grand-palace.jpg","height":725,"artist":"Basile Morin","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%81%E0%B8%81%E0%B9%89%E0%B8%A7_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_-_Wat_Phra_Kaew,_Temple_of_Emerald_Buddha,_Bangkok,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"ספארי וורלד":{"path":"images/guides/bangkok/safari-world.jpg","height":667,"artist":"Lerdsuwa","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Safari_World.jpg","licenseUrl":"http://creativecommons.org/licenses/by-sa/3.0/"},"שיט ארוחת ערב בנהר":{"path":"images/guides/bangkok/dinner-cruise.jpg","height":667,"artist":"permanently scatterbrained","license":"CC BY 2.0","source":"https://www.flickr.com/photos/iamagenious/365652448/","licenseUrl":"https://creativecommons.org/licenses/by/2.0/"},"דרים וורלד":{"path":"images/guides/bangkok/dream-world.jpg","height":750,"artist":"Thaweesak Churasri","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:%E0%B8%94%E0%B8%A3%E0%B8%B5%E0%B8%A1%E0%B9%80%E0%B8%A7%E0%B8%B4%E0%B8%A5%E0%B8%94%E0%B9%8C_Bangkok_Dream_World_-_panoramio_(4).jpg","licenseUrl":"https://creativecommons.org/licenses/by/3.0"},"מהאנאקון סקיווק":{"path":"images/guides/bangkok/mahanakhon.jpg","height":1334,"artist":"Chainwit.","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Mahanakhon_2019_Novembre.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"קרב מואי תאי":{"path":"images/guides/bangkok/muay-thai.jpg","height":750,"artist":"BrokenSphere","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Muay_Thai_match_at_Rajadamnern_Stadium_2007-05-20_15.JPG","licenseUrl":"https://creativecommons.org/licenses/by/3.0"},"SEA LIFE Bangkok":{"path":"images/guides/bangkok/sea-life.jpg","height":751,"artist":"กสิณธร ราชโอรส","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:SEA_LIFE_Bangkok_Ocean_World_in_2018_(18).jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"מופע הקברט קליפסו":{"path":"images/guides/bangkok/calypso.jpg","height":562,"artist":"Azreey","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Bangkok_-_Calypso_Cabaret_show.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"סיור אוכל בבנגקוק":{"path":"images/guides/bangkok/food-tour-a.jpg","height":614,"artist":"Marcin Konsek","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:2016_Bangkok%2C_Dystrykt_Samphanthawong%2C_Ulica_Yaowarat%2C_Uliczne_jedzenie_%2801%29.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}}},"hkt":{"t":{"איי פי פי ומפרץ מאיה":{"path":"images/guides/phuket/maya-bay.jpg","height":666,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Maya_Bay,_Koh_Phi_Phi,_Krabi,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"אי ג׳יימס בונד":{"path":"images/guides/phuket/james-bond-island.jpg","height":667,"artist":"Diego Delso","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Isla_Tapu,_Phuket,_Tailandia,_2013-08-20,_DD_36.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"טרקטורונים (ATV)":{"path":"images/guides/phuket/atv.jpg","height":667,"artist":"gstrosaker","license":"CC BY-SA 2.0","source":"https://www.flickr.com/photos/28477708@N04/5550553698/","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},"חוות פילים טיפולית":{"path":"images/guides/phuket/elephants.jpg","height":667,"artist":"un.cloned","license":"CC BY 2.0","source":"https://www.flickr.com/photos/uncloned/45786034584/","licenseUrl":"https://creativecommons.org/licenses/by/2.0/"},"מופע פוקט פנטזי":{"path":"images/guides/phuket/fantasea.jpg","height":667,"artist":"Walter Lim","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Phuket_FantaSea_(6548117563).jpg","licenseUrl":"https://creativecommons.org/licenses/by/2.0"},"איי סימילן":{"path":"images/guides/khao-lak/similan.jpg","height":750,"artist":"by Electrostatico","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Similan_Islands_Beach.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0"}}},"kbi":{"t":{"שייט ארבעת האיים":{"path":"images/guides/krabi/poda.jpg","height":429,"artist":"kallerna","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Koh_Poda_14.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"איי פי פי":{"path":"images/guides/koh-phi-phi/viewpoint.jpg","height":750,"artist":"Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Koh_Phi_Phi_viewpoint_(4463474673).jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0"},"איי הונג":{"path":"images/guides/krabi/hong-island.jpg","height":728,"artist":"Wolfgang Holzem","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:1.Ko_Hong_Island_-_Andaman_Sea_-_Krabi_Province,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"בריכת האמרלד והמעיינות החמים":{"path":"images/guides/krabi/emerald-pool.jpg","height":509,"artist":"Maksym Kozlenko","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Emerald_Pool_(Sa_Morakot).jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"קיאקים במנגרובים":{"path":"images/guides/krabi/ao-thalane-kayak.jpg","height":667,"artist":"Christophe95","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Kayaking_in_Ao_Thalane_04.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"מקלט פילים":{"path":"images/guides/krabi/elephant-sanctuary.jpg","height":667,"artist":"Capt' Gorgeous","license":"CC BY 2.0","source":"https://www.flickr.com/photos/ben_salter/49096710382/","licenseUrl":"https://creativecommons.org/licenses/by/2.0/"},"אי ג׳יימס בונד":{"path":"images/guides/phuket/james-bond-island.jpg","height":667,"artist":"Diego Delso","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Isla_Tapu,_Phuket,_Tailandia,_2013-08-20,_DD_36.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"טיפוס צוקים בריילי":{"path":"images/guides/krabi/railay-climbing.jpg","height":650,"artist":"Thitigul Kaewchingdoung","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Extreme_At_Railay_%2863650921%29.jpeg","licenseUrl":"https://creativecommons.org/licenses/by/3.0"}}},"phi":{"t":{"שייט לפי פי ליי ולמפרץ מאיה":{"path":"images/guides/koh-phi-phi/maya-bay.jpg","height":616,"artist":"Diego Delso","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Playa_Maya,_Ko_Phi_Phi,_Tailandia,_2013-08-19,_DD_13.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"אי במבו":{"path":"images/guides/koh-phi-phi/bamboo-island.jpg","height":750,"artist":"Christophe95","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Ko_Mai_Phai_and_Koh_Yung.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"צלילה ושנורקל":{"path":"images/guides/koh-phi-phi/snorkeling.jpg","height":667,"artist":"eliduke","license":"CC BY-SA 2.0","source":"https://www.flickr.com/photos/elisfanclub/2696469052/","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},"קיאק לחוף הקופים":{"path":"images/guides/koh-phi-phi/monkey-bay.jpg","height":666,"artist":"Alexey Komarov","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","source":"https://commons.wikimedia.org/wiki/File:Monkey_Beach_at_Phi_Phi_Don_Island_-_panoramio_(1).jpg"}}},"lan":{"t":{"הפארק הלאומי מו קו לנטה":{"path":"images/guides/koh-lanta/national-park.jpg","height":667,"artist":"Krzysztof Golik","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Lighthouse_in_Mu_Ko_Lanta_NP_(1).jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"שייט ארבעת האיים":{"path":"images/guides/koh-lanta/koh-kradan.jpg","height":667,"artist":"Marcin Konsek","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:2016_Prowincja_Trang,_Ko_Kradan_(02).jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"קו רוק":{"path":"images/guides/koh-lanta/koh-rok.jpg","height":667,"artist":"dronepicr","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Beach_ko_rok_yai,_Thailand_-_Strand_(19507307333).jpg","licenseUrl":"https://creativecommons.org/licenses/by/2.0"}}},"sam":{"t":{"שמורת אנג טונג":{"path":"images/guides/koh-samui/ang-thong-viewpoint.jpg","height":667,"artist":"Badin Limapornvanich","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Layers_of_limestone_islands%2C_Ang_Thong_National_Marine_Park.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"קו טאו וקו ננג יואן":{"path":"images/guides/koh-samui/nang-yuan.jpg","height":750,"artist":"ferda","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Ko_Tao,_Koh_Nang_Yuan.jpg","licenseUrl":"https://creativecommons.org/licenses/by/3.0"}}},"pha":{"t":{"מסיבת הירח המלא":{"path":"images/guides/koh-phangan/full-moon-party.jpg","height":667,"artist":"Per Meistrup","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Full-Moon-Party-2016_DSC03418w.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"שמורת אנג טונג":{"path":"images/guides/koh-phangan/ang-thong.jpg","height":745,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Mu_Ko_Ang_Thong,_Panoramic_view,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"טיול יום לקו טאו ולקו ננג יואן":{"path":"images/guides/koh-phangan/nang-yuan.jpg","height":750,"artist":"ferda","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Ko_Tao,_Koh_Nang_Yuan.jpg","licenseUrl":"https://creativecommons.org/licenses/by/3.0"},"מסיבת חצי הירח":{"path":"images/guides/koh-phangan/half-moon.jpg","height":667,"artist":"Deiz","license":"CC BY 2.5","source":"https://commons.wikimedia.org/wiki/File:Halfmoondeiz.jpg","licenseUrl":"https://creativecommons.org/licenses/by/2.5"}}},"tao":{"t":{"קו ננג יואן":{"path":"images/guides/koh-tao/nang-yuan.jpg","height":750,"artist":"ferda","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Ko_Tao,_Koh_Nang_Yuan.jpg","licenseUrl":"https://creativecommons.org/licenses/by/3.0"},"תצפית ג׳ון סוואן":{"path":"images/guides/koh-tao/john-suwan.jpg","height":667,"artist":"kallerna","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:John-Suwan_Viewpoint_Ko_Tao_3.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"צלילה":{"path":"images/guides/koh-tao/diving.jpg","height":667,"artist":"Amada44","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Diving_Ko_Tao,_Thailand_1143.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"שייט סביב האי":{"path":"images/guides/koh-tao/longtails.jpg","height":667,"artist":"ויקישיתוף","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Koh_Tao_Mae_Haad_longtails.jpg","licenseUrl":"http://creativecommons.org/licenses/by-sa/3.0/"}}},"cha":{"t":{"מפל קלונג פלו":{"path":"images/guides/koh-chang/khlong-phlu.jpg","height":666,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Klong_Plu_Waterfall,_Ko_Chang,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"קיאקים במנגרובים":{"path":"images/guides/koh-chang/mangrove.jpg","height":667,"artist":"MintJazzMania","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:ID_1045_Salakpetch_Mangrove_Forest,_Mu_Ko_Chang_National_Park,_%E0%B8%AD%E0%B8%8A.%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%8A%E0%B9%89%E0%B8%B2%E0%B8%87_YMD_20200213_172218.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"שייט שנורקל לאיים בדרום":{"path":"images/guides/koh-chang/koh-rang.jpg","height":667,"artist":"kallerna","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Small_island_next_to_Ko_Rang.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}}},"cmi":{"t":{"מקלט פילים אתי":{"path":"images/guides/chiang-mai/elephants.jpg","height":667,"artist":"Evo Flash","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Patara_Elephant_Sanctuary,_Chiang_Mai_2012.jpg","licenseUrl":"https://creativecommons.org/licenses/by/2.0"},"טיול יום לצ׳יאנג ראי":{"path":"images/guides/chiang-rai/white-temple.jpg","height":679,"artist":"JohnoPolo","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Wat_Rong_Khun_-_The_White_Temple_at_Chiang_Rai.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"טיול יום לדוי אינתנון":{"path":"images/guides/chiang-mai/doi-inthanon.jpg","height":564,"artist":"Fixst01","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Doi_Inthanon_National_Park_in_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"הספארי הלילי":{"path":"images/guides/chiang-mai/night-safari.jpg","height":667,"artist":"KungDekZa","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Chiang_Mai_Night_Safari_Rhinoceros.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"רפטינג במאה טנג":{"path":"images/guides/chiang-mai/mae-taeng-rafting-b.jpg","height":750,"artist":"Deror Avi","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Chiang_Mai_Province_P1110496.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"שיעור בישול תאילנדי":{"path":"images/guides/chiang-mai/cooking-class-c.jpg","height":750,"artist":"Weldon Kennedy","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:Thailand_2016_%28147_of_422%29_%2832365416965%29.jpg","licenseUrl":"https://creativecommons.org/licenses/by/2.0"}}},"cri":{"t":{"המקדש הלבן":{"path":"images/guides/chiang-rai/white-temple-sun.jpg","height":1499,"artist":"Ahmet Yüksek","source":"https://www.pexels.com/photo/exquisite-white-temple-in-chiang-rai-thailand-37612560/","license":"Pexels","licenseUrl":"https://www.pexels.com/license/"},"הבית השחור (באן דאם)":{"path":"images/guides/chiang-rai/baan-dam.jpg","height":667,"artist":"Szwendam się","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Muzeum_Baan_Dam,_nazywane_%E2%80%9ECzarnym_Domem%E2%80%9D_w_Chiang_Rai,_Tajlandia.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}}},"pty":{"t":{"קו לאן":{"path":"images/guides/pattaya/koh-larn.jpg","height":700,"artist":"Roweromaniak","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Wyspa_Ko_Lan_L1Q-9A.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"מקדש האמת":{"path":"images/guides/pattaya/sanctuary-of-truth.jpg","height":666,"artist":"Rolf Heinrich, Köln","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Sanctuary_of_Truth_2016-02-19-02.jpg","licenseUrl":"https://creativecommons.org/licenses/by/3.0"},"גן נונג נוץ׳":{"path":"images/guides/pattaya/nong-nooch.jpg","height":750,"artist":"Brenden Brain","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Nong_Nooch_Tropical_Botanical_Garden.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"פארק המים קולומביה פיקצ׳רס":{"path":"images/guides/pattaya/aquaverse.jpg","height":667,"artist":"Tozpithan","license":"CC0","source":"https://commons.wikimedia.org/wiki/File:Aquaverse_mega_pool.jpg","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en"},"פארק המים רמאיאנה":{"path":"images/guides/pattaya/ramayana.jpg","height":667,"artist":"Ramayana Water Park","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:RWP-Overview.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"Art in Paradise":{"path":"images/guides/pattaya/art-in-paradise.jpg","height":695,"artist":"Art in Paradise Pattaya","license":"באישור המוזיאון","source":"","licenseUrl":""},"ריפליס":{"path":"images/guides/pattaya/ripleys.jpg","height":665,"artist":"PattayaPatrol","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:DZ6_1741_A_bright_red_vintage_airplane_appears_to_have_crash-landed_into_the_rooftop_of_a_bustling_nighttime_shopping_complex_drawing_visitors_toward_the_illuminated_Ripleys_Believe_It_or_Not_museum_entrance.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"מיני סיאם":{"path":"images/guides/pattaya/mini-siam.jpg","height":750,"artist":"Ruslik0","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Mini_Siam_%28Pattaya%29_42.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"גן החיות הפתוח קאו קיאו":{"path":"images/guides/pattaya/khao-kheow.jpg","height":665,"artist":"Dean Croshere","license":"CC BY 2.0","source":"https://commons.wikimedia.org/wiki/File:White_Tiger_%284323862577%29.jpg","licenseUrl":"https://creativecommons.org/licenses/by/2.0"}}},"hua":{"t":{"ארמון מריגדאיוואן":{"path":"images/guides/hua-hin/mrigadayavan.jpg","height":667,"artist":"Supanut Arunoprayote","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Maruekkhathayawan_(III).jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"מערת פראיה נקון":{"path":"images/guides/hua-hin/phraya-nakhon.jpg","height":667,"artist":"BerryJ","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:01-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%99%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B8%84%E0%B8%B9%E0%B8%AB%E0%B8%B2%E0%B8%84%E0%B8%A4%E0%B8%AB%E0%B8%B2%E0%B8%AA%E0%B8%99%E0%B9%8C.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"הפארק הלאומי קאנג קראצ׳אן":{"path":"images/guides/hua-hin/kaeng-krachan.jpg","height":667,"artist":"Kriengsak Jirasirirojanakorn","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Khao_Phanoen_Thung_viewpoint_Kaeng_Krachan_National_Park_4.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}}},"kan":{"t":{"מפלי אראוואן":{"path":"images/guides/kanchanaburi/erawan.jpg","height":669,"artist":"FearOfMusic","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Erawan_Falls_4.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"מוזיאון מסילת תאילנד–בורמה":{"path":"images/guides/kanchanaburi/railway-centre.jpg","height":642,"artist":"Gasson nz","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Exterior_of_the_Centre.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"רכבת מסילת המוות":{"path":"images/guides/kanchanaburi/death-railway.jpg","height":667,"artist":"Nick Steemans","license":"CC BY 3.0","source":"https://commons.wikimedia.org/wiki/File:Kanchanaburi,_death_railway_-_panoramio.jpg","licenseUrl":"https://creativecommons.org/licenses/by/3.0"},"שיט ברפסודה על הנהר":{"path":"images/guides/kanchanaburi/bamboo-rafting.jpg","height":667,"artist":"Nagyman","license":"CC BY-SA 2.0","source":"https://www.flickr.com/photos/nagy/2812747/","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},"הפארק הלאומי סאי יוק":{"path":"images/guides/kanchanaburi/sai-yok-noi.jpg","height":667,"artist":"Draeco","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Sai_Yok_Noi_Falls_wv.JPG","licenseUrl":""}}},"pai":{"t":{"מערת לוד":{"path":"images/guides/pai/tham-lod.jpg","height":666,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Tham_Lot_(cave),_Nam_Lod,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"}}},"ubo":{"t":{"פארק פה טאם":{"path":"images/guides/ubon-ratchathani/pha-taem.jpg","height":647,"artist":"Alabama Martin Künzel, Berlin, 2012","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Pha_Taem_National_Park_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"}}},"udo":{"t":{"באן צ׳יאנג":{"path":"images/guides/udon-thani/ban-chiang.jpg","height":532,"artist":"Steve from Bangkok, Thailand","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Ban_Chiang_excavations.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0"},"אגם הלוטוס האדום":{"path":"images/guides/udon-thani/red-lotus-lake.jpg","height":750,"artist":"ToeHA","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Red_Lotus_Lake,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},"פארק פו פראבאט":{"path":"images/guides/udon-thani/phu-phra-bat.jpg","height":667,"artist":"Theppitak Karoonboonyanan","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Rock_formation_in_Phu_Phra_Bat.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0"}}},"ayu":{"t":{"וואט מהאטאט":{"path":"images/guides/ayutthaya/wat-mahathat.jpg","height":666,"artist":"Diego Delso","license":"CC BY-SA 3.0","source":"https://commons.wikimedia.org/wiki/File:Templo_Mahathat,_Ayutthaya,_Tailandia,_2013-08-23,_DD_06.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},"וואט פרה סי סאנפט":{"path":"images/guides/ayutthaya/wat-phra-si-sanphet.jpg","height":666,"artist":"Supanut Arunoprayote","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Three_Chedi(s)_of_Wat_Phra_Si_Sanphet.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"וואט צ׳איוואטנאראם":{"path":"images/guides/ayutthaya/ayutthaya.jpg","height":666,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Wat_Chaiwatthanaram_2,_Ayutthaya,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"ארמון באנג פה אין":{"path":"images/guides/ayutthaya/bang-pa-in-hall.jpg","height":750,"artist":"Chainwit.","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Bang_Pa-in_-_Ishavaraya_Divya_Asna_Hall_%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%99%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B9%84%E0%B8%AD%E0%B8%A8%E0%B8%A7%E0%B8%A3%E0%B8%A3%E0%B8%A2%E0%B9%8C%E0%B8%97%E0%B8%B4%E0%B8%9E%E0%B8%A2%E0%B8%AD%E0%B8%B2%E0%B8%AA%E0%B8%99%E0%B9%8C_%282025%29_-_img_02.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"}}},"sok":{"t":{"אגם צ׳או לאן":{"path":"images/guides/khao-sok/cheow-lan.jpg","height":695,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Trees_rising_out_of_Cheow_Lan_Lake,_blue_sky,_eternal_summer_in_Surat_Thani_edited.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"יער קאו סוק":{"path":"images/guides/khao-sok/khao-sok-forest.jpg","height":666,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Khao_Sok_primary_tropical_rainforest,_southern_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"שיט קאנו בנהר סוק":{"path":"images/guides/khao-sok/sok-river-a.jpg","height":750,"artist":"Christophe95","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Sok_River.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}}},"lak":{"t":{"איי סימילן":{"path":"images/guides/khao-lak/similan.jpg","height":750,"artist":"by Electrostatico","license":"CC BY-SA 2.0","source":"https://commons.wikimedia.org/wiki/File:Similan_Islands_Beach.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0"},"קאו סוק ואגם צ׳או לאן":{"path":"images/guides/khao-sok/cheow-lan.jpg","height":695,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Trees_rising_out_of_Cheow_Lan_Lake,_blue_sky,_eternal_summer_in_Surat_Thani_edited.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"},"איי סורין":{"path":"images/guides/khao-lak/surin-islands.jpg","height":667,"artist":"The Cosmonaut","license":"CC BY-SA 2.5 ca","source":"https://commons.wikimedia.org/wiki/File:Unnamed_beach,_North_Surin_Island_panorama.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.5/ca/deed.en"},"מפרץ פאנג נגה ואי ג׳יימס בונד":{"path":"images/guides/phuket/phang-nga.jpg","height":666,"artist":"© Vyacheslav Argenberg","license":"CC BY 4.0","source":"https://commons.wikimedia.org/wiki/File:Phang_Nga_Bay,_Karst_islands,_Thailand.jpg","licenseUrl":"https://creativecommons.org/licenses/by/4.0"}}}};
;
const PAID = {
bkk: [
"קרב מואי תאי",
"הארמון המלכותי ומקדש הבודהה מאמרלד",
"ואט פו",
"ואט ארון",
"ספארי וורלד",
"SEA LIFE Bangkok",
"דרים וורלד",
"שיט ארוחת ערב בנהר",
"עיסוי תאילנדי",
"בית ג׳ים תומפסון",
"מהאנאקון סקיווק",
],
hkt: [
"אי הקורל (קו הה)",
"טרקטורונים (ATV)",
"פליינג הנומן",
"מופע הקברט סיימון",
"איי פי פי",
"מפרץ פאנג נגה",
"פארקי מים",
"קרנבל מג׳יק",
"מקלט פילים",
"ספא בריזורט",
"שייט פרטי",
"איי פי פי ומפרץ מאיה",
"איי סימילן",
"איי ראצ׳ה",
],
sam: [
"אי החזירים (קו מדסום)",
"טיול אופנועי ים לאיים",
"ספארי ג׳יפים בג׳ונגל",
"הגן הסודי של בודהה",
"שמורת אנג טונג",
"מקלט פילים",
"קו טאו וקו ננג יואן",
],
kbi: [
"שייט שבעת האיים בשקיעה",
"מקלט פילים",
"טרקטורונים (ATV)",
"שייט ארבעת האיים",
"בריכת האמרלד והמעיינות החמים",
"קיאקים במנגרובים",
"איי הונג",
"ספא בריזורט בקלונג מואנג",
"איי פי פי",
],
pha: [
"מסיבת חצי הירח",
"מסיבת הג׳ונגל",
"מסיבת הירח המלא בהאד רין",
"שמורת אנג טונג",
"קו ננג יואן",
"יוגה ומרכזי בריאות",
],
phi: ["מפרץ מאיה", "תצפית פי פי", "פילה לגון", "אי במבו", "שייט שנורקל", "שייט סביב פי פי ליי"],
cmi: [
"גרנד קניון צ׳יאנג מאי",
"רפטינג במאה טנג",
"ואט פרה טאט דוי סוטפ",
"דוי אינתנון",
"מקלט פילים אתי",
"הספארי הלילי",
"אומגות ואטרקציות בג׳ונגל",
"שיעור בישול תאילנדי",
],
pty: [
"פארק המים רמאיאנה",
"מקדש האמת",
"גן נונג נוץ׳",
"השוק הצף של ארבעת האזורים",
"פארקי מים",
"Art in Paradise",
"גן החיות הפתוח קאו קיאו",
"אנדרווטר וורלד פטאיה",
"מופע קברט",
],
lak: ["איי סימילן"],
lan: ["הפארק הלאומי מו קו לנטה", "שייט ארבעת האיים", "קו רוק"],
tao: ["קו ננג יואן", "תצפית ג׳ון סוואן", "צלילה", "שייט סביב האי"],
cha: ["מפל קלונג פלו", "קיאקים במנגרובים", "שייט שנורקל לאיים בדרום"],
cri: ["המקדש הלבן", "הבית השחור (באן דאם)"],
hua: ["ארמון מריגדאיוואן", "פארק המים ואנה נאווה", "מערת פראיה נקון", "הפארק הלאומי קאנג קראצ׳אן"],
kol: ["ספורט ימי"],
kan: [
"מפלי אראוואן",
"מוזיאון מסילת תאילנד–בורמה",
"רכבת מסילת המוות",
"שיט ברפסודה על הנהר",
"הפארק הלאומי סאי יוק",
],
pai: ["המעיינות החמים טה פאי", "מערת לוד"],
ayu: ["וואט מהאטאט", "וואט פרה סי סאנפט", "וואט צ׳איוואטנאראם", "ארמון באנג פה אין", "שיט בנהר בשקיעה"],
sok: ["אגם צ׳או לאן", "יער קאו סוק", "שיט קאנו בנהר סוק", "אבובים בנהר"],
udo: ["באן צ׳יאנג", "אגם הלוטוס האדום", "פארק פו פראבאט"],
ubo: ["פארק פה טאם"],
sme: ["שייט סביב האי"],
kud: ["קיאקים בנהר קלונג צ׳או"],
lip: ["שייט לונגטייל לאיים"],
yao: ["שייט לאיי הונג", "שייט לונגטייל פרטי"],
skt: ["מופע האור והקול"],
};
const isPaid = (id, title) => (PAID[id] || []).includes(title);
;
const ATTR_EN = {
"הארמון המלכותי ומקדש הבודהה מאמרלד": "Grand Palace & Wat Phra Kaew",
"ואט פו": "Wat Pho",
"ואט ארון": "Wat Arun",
"שוק צ׳טוצ׳אק": "Chatuchak Weekend Market",
"קאו סאן רואד": "Khao San Road",
"אייקונסיאם ואסיאטיק": "ICONSIAM & Asiatique",
"שוק פראטונם ופלטינום": "Pratunam Market & Platinum Fashion Mall",
"שוק הלילה ג׳ודפיירס": "Jodd Fairs Night Market",
"קניוני סיאם": "Siam Paragon, MBK & Siam Square",
"טרמינל 21": "Terminal 21",
"צ׳יינה טאון (יאוורט)": "Chinatown (Yaowarat)",
"קרב מואי תאי": "Muay Thai Fight Night",
"ספארי וורלד": "Safari World",
"דרים וורלד": "Dream World",
"פארק לומפיני": "Lumphini Park",
"שיט ארוחת ערב בנהר": "Chao Phraya Dinner Cruise",
"בית ג׳ים תומפסון": "Jim Thompson House",
"מהאנאקון סקיווק": "Mahanakhon SkyWalk",
"איותאיה": "Ayutthaya",
"השוק הצף דאמנון סדואק ושוק הרכבת מאקלונג": "Damnoen Saduak Floating Market & Maeklong Railway Market",
"קנצ׳נבורי": "Kanchanaburi",
"פאטונג ובנגלה רואד": "Patong Beach & Bangla Road",
"איי פי פי": "Phi Phi Islands",
"מפרץ פאנג נגה": "Phang Nga Bay (James Bond Island)",
"הבודהה הגדול": "Big Buddha Phuket",
"אי הקורל (קו הה)": "Coral Island (Koh Hey)",
"העיר העתיקה של פוקט": "Phuket Old Town",
"קייפ פרומתפ": "Promthep Cape",
"ואט צ׳אלונג": "Wat Chalong",
"שוק הלילה של סוף השבוע": "Phuket Weekend Night Market (Naka)",
"טרקטורונים (ATV)": "ATV Tour",
"פליינג הנומן": "Flying Hanuman Zipline",
"מופע הקברט סיימון": "Simon Cabaret",
"קניון ג׳אנגסילון": "Jungceylon Mall",
"קרנבל מג׳יק": "Carnival Magic",
"חופי קאטה וקארון": "Kata & Karon Beaches",
"איי פי פי ומפרץ מאיה": "Phi Phi Islands & Maya Bay",
"איי סימילן": "Similan Islands",
"איי ראצ׳ה": "Racha Islands",
"אי החזירים (קו מדסום)": "Pig Island (Koh Madsum)",
"טיול אופנועי ים לאיים": "Jet Ski Island Tour",
"הבודהה הגדול ומקדש פלאי לאם": "Big Buddha & Wat Plai Laem",
"כפר הדייגים בבופוט": "Fisherman's Village, Bophut",
"חוף צ׳אוונג": "Chaweng Beach",
"מפלי נא מואנג": "Na Muang Waterfalls",
"סלעי הין טה והין יאי": "Hin Ta & Hin Yai Rocks",
"הגן הסודי של בודהה": "Secret Buddha Garden",
"ספארי ג׳יפים בג׳ונגל": "Jungle Jeep Safari",
"שמורת אנג טונג": "Ang Thong Marine Park",
"חוף צ׳אוונג וחוף למאי": "Chaweng & Lamai Beaches",
"שקיעה בליפה נוי": "Lipa Noi Sunset",
"קו טאו וקו ננג יואן": "Koh Tao & Koh Nang Yuan",
"קופנגן": "Koh Phangan",
"ריילי וחוף פרה נאנג": "Railay & Phra Nang Beach",
"שייט ארבעת האיים": "4 Islands Tour",
"או נאנג": "Ao Nang",
"מקדש מערת הנמר": "Tiger Cave Temple (Wat Tham Suea)",
"בריכת האמרלד והמעיינות החמים": "Emerald Pool & Hot Springs",
"שייט שבעת האיים בשקיעה": "7 Islands Sunset Tour",
"שוק הלילה בעיר קראבי": "Krabi Town Walking Street",
"חוף נופארט תארה": "Noppharat Thara Beach",
"איי הונג": "Hong Islands",
"קו לנטה": "Koh Lanta",
"מסיבת הירח המלא בהאד רין": "Full Moon Party, Haad Rin",
"מסיבת חצי הירח": "Half Moon Party",
"מסיבת הג׳ונגל": "Jungle Experience Party",
"בוטל ביץ׳ (האד קואט)": "Bottle Beach",
"קו מה": "Koh Ma",
"שוק הלילה בתונג סאלה": "Thong Sala Night Market",
"תצפית דומסילה": "Domesila Viewpoint",
"מפל טאן סדט": "Than Sadet Waterfall",
"חוף טונג נאי פאן": "Thong Nai Pan Beach",
"קו טאו": "Koh Tao",
"קו ננג יואן": "Koh Nang Yuan",
"מפרץ מאיה": "Maya Bay",
"תצפית פי פי": "Phi Phi Viewpoint",
"פילה לגון": "Pileh Lagoon",
"אי במבו": "Bamboo Island",
"חוף לו דאלום": "Loh Dalum Beach",
"חוף לונג ביץ׳": "Long Beach",
"חוף הקופים": "Monkey Beach",
"ואט פרה טאט דוי סוטפ": "Wat Phra That Doi Suthep",
"מקדשי העיר העתיקה": "Old City Temples",
"שוק הרחוב של יום ראשון": "Sunday Walking Street",
"בזאר הלילה": "Night Bazaar",
"מפל הדבק (בואה טונג)": "Sticky Waterfall (Bua Tong)",
"גרנד קניון צ׳יאנג מאי": "Grand Canyon Chiang Mai",
"דוי אינתנון": "Doi Inthanon",
"שוק וורורוט": "Warorot Market",
"רפטינג במאה טנג": "Mae Taeng Rafting",
"הכפר מאה קמפונג": "Mae Kampong Village",
"מקלט פילים אתי": "Ethical Elephant Sanctuary",
"הספארי הלילי": "Chiang Mai Night Safari",
"שיעור בישול תאילנדי": "Thai Cooking Class",
"בתי קפה בנימאן": "Nimman Cafés",
"צ׳יאנג ראי": "Chiang Rai",
"פאי": "Pai",
"מקדש האמת": "Sanctuary of Truth",
"גן נונג נוץ׳": "Nong Nooch Garden",
"קו לאן": "Koh Larn",
"ווקינג סטריט": "Walking Street",
"השוק הצף של ארבעת האזורים": "Pattaya Floating Market",
"תצפית פטאיה": "Pattaya Viewpoint",
"טרמינל 21 פטאיה": "Terminal 21 Pattaya",
"פארק המים רמאיאנה": "Ramayana Water Park",
"גן החיות הפתוח קאו קיאו": "Khao Kheow Open Zoo",
"אנדרווטר וורלד פטאיה": "Underwater World Pattaya",
"מופע קברט": "Cabaret Show",
"שקיעה בפראטמנק": "Pratumnak Hill Sunset",
"קו סמט": "Koh Samet",
"אנדרטת הצונאמי וסירת המשטרה 813": "Tsunami Memorial & Police Boat 813",
"שוק באנג ניאנג": "Bang Niang Market",
"מפל צ׳ונג פה": "Chong Fa Waterfall",
"חופי קוק קאק ובאנג ניאנג": "Khuk Khak & Bang Niang Beaches",
"הפארק הלאומי קאו לאק–לאם רו": "Khao Lak–Lam Ru National Park",
"קאו סוק": "Khao Sok",
"לנטה העתיקה": "Lanta Old Town",
"סלאדן": "Saladan",
"פראה אה": "Phra Ae",
"חוף קאנטיאנג": "Kantiang Bay",
"הפארק הלאומי מו קו לנטה": "Mu Ko Lanta National Park",
"חוף פראה אה (לונג ביץ׳)": "Phra Ae (Long Beach)",
"חוף קלונג דאו": "Klong Dao Beach",
"קו רוק": "Koh Rok",
"קו פי פי": "Koh Phi Phi",
"מפרץ או לוק": "Aow Leuk Bay",
"מאה האד": "Mae Haad",
"סאירי": "Sairee Beach",
"תצפית ג׳ון סוואן": "John-Suwan Viewpoint",
"צלילה": "Scuba Diving",
"שנורקל במפרץ טנוטה": "Tanote Bay Snorkeling",
"שארק ביי": "Shark Bay",
"קופנגן וקוסמוי": "Koh Phangan & Koh Samui",
"מפל קלונג פלו": "Klong Plu Waterfall",
"באנג באו": "Bang Bao",
"ווייט סנד ביץ׳": "White Sand Beach",
"לונלי ביץ׳": "Lonely Beach",
"כפר הדייגים סלאק פט": "Salak Phet Fishing Village",
"חוף קלונג פראו": "Klong Prao Beach",
"ריזורט בקאי באה": "Kai Bae",
"שייט שנורקל לאיים בדרום": "Koh Rang & Koh Wai Snorkel Trip",
"המקדש הלבן": "White Temple (Wat Rong Khun)",
"המקדש הכחול": "Blue Temple (Wat Rong Suea Ten)",
"הבית השחור (באן דאם)": "Black House (Baan Dam)",
"ואט הואי פלה קאנג": "Wat Huay Pla Kang",
"מגדל השעון": "Clock Tower",
"פארק סינגהה": "Singha Park",
"משולש הזהב": "Golden Triangle",
"דוי מאה סלונג": "Doi Mae Salong",
"מאה סאי": "Mae Sai",
"קאו טאקיאב": "Khao Takiab",
"תחנת הרכבת": "Hua Hin Railway Station",
"שוק הלילה של הואה הין": "Hua Hin Night Market",
"שוק סיקדה": "Cicada Market",
"ארמון מריגדאיוואן": "Mrigadayavan Palace",
"פארק המים ואנה נאווה": "Vana Nava Water Jungle",
"פארק סנטוריני": "Santorini Park",
"כרם הואה הין הילס": "Hua Hin Hills Vineyard",
"מערת פראיה נקון": "Phraya Nakhon Cave",
"הפארק הלאומי קאנג קראצ׳אן": "Kaeng Krachan National Park",
"טאוון": "Tawaen Beach",
"סאמה": "Samae Beach",
"נא באן": "Na Ban",
"חוף טיין": "Tien Beach",
"חוף נואל": "Nual Beach",
"פטאיה": "Pattaya",
"הגשר על נהר הקוואי": "Bridge on the River Kwai",
"מפלי אראוואן": "Erawan Falls",
"נהר הקוואי": "River Kwai",
"בית הקברות של בעלות הברית": "Kanchanaburi War Cemetery",
"מוזיאון מסילת תאילנד–בורמה": "Thailand–Burma Railway Centre",
"מעבר הלפייר": "Hellfire Pass",
"רכבת מסילת המוות": "Death Railway Train",
"הפארק הלאומי סאי יוק": "Sai Yok National Park",
"קניון פאי": "Pai Canyon",
"וואט פרה טאט מאה ין": "Wat Phra That Mae Yen (White Buddha)",
"מרכז פאי": "Pai Walking Street",
"גשר הבמבוק בון קו סו": "Boon Ko Ku So Bamboo Bridge",
"מפל מו פאנג": "Mo Paeng Waterfall",
"המעיינות החמים טה פאי": "Tha Pai Hot Springs",
"כפר סנטיצ׳ון": "Santichon Village",
"תצפית יון לאי": "Yun Lai Viewpoint",
"מערת לוד": "Tham Lod Cave",
"מאה הונג סון": "Mae Hong Son",
"וואט מהאטאט": "Wat Mahathat",
"וואט פרה סי סאנפט": "Wat Phra Si Sanphet",
"האי ההיסטורי": "Ayutthaya Historical Park",
"וואט צ׳איוואטנאראם": "Wat Chaiwatthanaram",
"וואט לוקאיסוטה": "Wat Lokayasutharam",
"ארמון באנג פה אין": "Bang Pa-In Palace",
"השוק הצף של איותאיה": "Ayutthaya Floating Market",
"בנגקוק": "Bangkok",
"אגם צ׳או לאן": "Cheow Lan Lake",
"יער קאו סוק": "Khao Sok National Park",
"כפר קאו סוק": "Khao Sok Village",
"שיט קאנו בנהר סוק": "Sok River Canoeing",
"קאו לאק": "Khao Lak",
"באן צ׳יאנג": "Ban Chiang",
"אגם הלוטוס האדום": "Red Lotus Lake",
"נונג פראג׳אק": "Nong Prajak Park",
"פארק פו פראבאט": "Phu Phrabat Historical Park",
"שקיעה באגם נונג פראג׳אק": "Nong Prajak Lake",
"נונג קאי ונהר המקונג": "Nong Khai & the Mekong",
"מקדש פו טוק": "Wat Phu Tok",
"וואט תונג סי מואנג": "Wat Thung Si Mueang",
"פארק פה טאם": "Pha Taem National Park",
"מרכז אובון": "Ubon Ratchathani City",
"וואט סירינדהורן": "Wat Sirindhorn",
"סם פאן בוק": "Sam Phan Bok",
"פסטיבל הנרות": "Candle Festival",
"קונג צ׳יאם": "Khong Chiam",
"חוף סאי קאו": "Hat Sai Kaew",
"מפרץ וונג דואן": "Ao Wong Duean",
"אאו פראו": "Ao Prao",
"אאו פאי ואאו פוטסה": "Ao Phai & Ao Phutsa",
"אאו וואי": "Ao Wai",
"חוף קלונג צ׳או": "Klong Chao Beach",
"מפלי קלונג צ׳או": "Klong Chao Waterfall",
"מפרץ באנג באו": "Bang Bao Bay",
"אאו נוי": "Ao Noi",
"אאו סלאד": "Ao Salad",
"חוף סאנרייז": "Sunrise Beach",
"חוף פטאיה": "Pattaya Beach (Koh Lipe)",
"רחוב ההליכה": "Walking Street",
"חוף סאנסט": "Sunset Beach",
"איי אדאנג וראווי": "Koh Adang & Koh Rawi",
"קו הין נגאם": "Koh Hin Ngam",
"טיול אופניים באי": "Cycling around the island",
"חוף פאסאי": "Pasai Beach",
"שייט לאיי הונג": "Hong Islands boat trip",
"כפר הדייגים ומזח מאנו": "Manoh Pier",
"קו יאו יאי": "Koh Yao Yai",
"הפארק ההיסטורי של סוקוטאי": "Sukhothai Historical Park",
"ואט מהאטאט": "Wat Mahathat",
"ואט סי צ׳ום": "Wat Si Chum",
"ואט סה סי": "Wat Sa Si",
"המוזיאון הלאומי ראמקאמהנג": "Ramkhamhaeng National Museum",
"הפארק ההיסטורי סי סאטצ׳אנאלאי": "Si Satchanalai Historical Park",
};
const attrEn = (title) => ATTR_EN[title] || "";
;
const TOUR_CATS = { sea: "ים ושייט", extreme: "אקסטרים", family: "משפחות", animals: "בעלי חיים", shows: "מופעים ומסיבות", culture: "תרבות וטיולי יום", couples: "זוגות" };
// כמה אטרקציות מוצגות מיד בכל יעד. הראשונות ברשימה הן הפופולריות, והשאר נפתחות בכפתור "כל האטרקציות".
// יעד שלא מופיע כאן מציג 4.
const TOURS_TOP = { bkk: 6, hkt: 7, sam: 6, kbi: 6, pha: 5, cmi: 6, pty: 6 };
const toursTop = (id) => TOURS_TOP[id] || 4;
const TOURS = {
bkk: [
["הארמון המלכותי ומקדש הבודהה מאמרלד", "Grand Palace & Wat Phra Kaew", "סיור במתחם המלכותי ובמקדש החשוב ביותר בתאילנד.", ["culture"]],
["ספארי וורלד", "Safari World", "ספארי בנסיעה ופארק חיות עם מופעים. יום שלם.", ["family", "animals"]],
["השוק הצף ושוק הרכבת", "Damnoen Saduak & Maeklong Railway Market", "טיול יום לשוק הצף ולשוק שהרכבת עוברת בתוכו.", ["culture"], {"path":"images/guides/bangkok/floating-market.jpg","artist":"No(0)GoodNamesLeft","source":"https://commons.wikimedia.org/wiki/File:(02g)_Damnoen_Saduak_Floating_Market_(NgnL)-07580.jpg","license":"CC BY-SA 4.0"}],
["שיט ארוחת ערב בנהר", "Chao Phraya Dinner Cruise", "ארוחת ערב על סירה לאורך המקדשים המוארים.", ["couples"]],
["דרים וורלד", "Dream World", "פארק שעשועים עם מתקנים לכל הגילים.", ["family"]],
["טיול יום לקנצ׳נבורי", "Kanchanaburi Day Trip", "גשר הקוואי ומפלי אראוואן.", ["culture"], {"path":"images/guides/kanchanaburi/river-kwai-bridge.jpg","artist":"Krzysztof Golik","source":"https://commons.wikimedia.org/wiki/File:River_Kwai_bridge_(20).jpg","license":"CC BY-SA 4.0"}],
["מהאנאקון סקיווק", "Mahanakhon SkyWalk", "תצפית עם רצפת זכוכית בראש אחד המגדלים הגבוהים בעיר.", ["couples", "family"]],
["קרב מואי תאי", "Muay Thai Fight Night", "ערב קרבות אגרוף תאילנדי באצטדיון.", ["shows"]],
["SEA LIFE Bangkok", "SEA LIFE Bangkok Ocean World", "אקווריום עם מנהרה תת־ימית בקניון סיאם פרגון.", ["family", "animals"]],
["מדאם טוסו בנגקוק", "Madame Tussauds Bangkok", "מוזיאון דמויות שעווה במרכז סיאם.", ["family"]],
["מופע הקברט קליפסו", "Calypso Cabaret", "מופע קברט ותיק ומוכר באסיאטיק.", ["shows"]],
["סיור אוכל בבנגקוק", "Bangkok Food Tour", "סיור טעימות עם מדריך בצ׳יינה טאון או בעיר העתיקה.", ["culture"]],
["טיול יום לאיותאיה", "Ayutthaya Day Trip", "הבירה העתיקה ומקדשיה, כשעה וחצי מבנגקוק.", ["culture"], {"path":"images/guides/bangkok/ayutthaya.jpg","artist":"© Vyacheslav Argenberg","source":"https://commons.wikimedia.org/wiki/File:Wat_Chaiwatthanaram_2,_Ayutthaya,_Thailand.jpg","license":"CC BY 4.0"}],
],
lak: [
["איי סימילן", "Similan Islands", "שייט יום לאחד מאתרי השנורקל היפים בעולם. פתוח רק בחלק מהשנה.", ["sea"]],
["קאו סוק ואגם צ׳או לאן", "Khao Sok & Cheow Lan Lake", "טיול יום ליער הגשם: שיט בלונגטייל בין צוקי הגיר של האגם.", ["culture", "family"]],
["מפגש עם פילים", "Elephant Experience", "חצי יום עם פילים באזור קאו לאק.", ["animals", "family"]],
["איי סורין", "Surin Islands", "שייט יום לשנורקל בפארק הימי מו קו סורין. פתוח רק בחלק מהשנה.", ["sea"]],
["מפרץ פאנג נגה ואי ג׳יימס בונד", "Phang Nga Bay & James Bond Island", "שייט יום בין צוקי הגיר של המפרץ.", ["sea"]],
["רפטינג במבוק", "Bamboo Rafting", "שיט רגוע על רפסודת במבוק בנהר, בתוך הג׳ונגל.", ["family", "couples"]],
["סדנת בישול תאילנדי", "Thai Cooking Class", "מבשלים מנות תאילנדיות עם שף מקומי.", ["culture", "couples"]],
],
hkt: [
["איי פי פי ומפרץ מאיה", "Phi Phi Islands & Maya Bay", "שייט יום בסירה מהירה, עם שנורקל וחופים.", ["sea"]],
["אי ג׳יימס בונד", "James Bond Island (Phang Nga Bay)", "שייט בין צוקי הגיר של מפרץ פאנג נגה, כולל קיאקים.", ["sea"]],
["טרקטורונים (ATV)", "ATV Tour", "רכיבה בשבילי ג׳ונגל עם נוף לים.", ["extreme"]],
["חוות פילים טיפולית", "Elephant Sanctuary Phuket", "האכלה ורחצה של פילים בלי רכיבה.", ["animals", "family"]],
["פארק המים אנדמנדה", "Andamanda Water Park", "פארק המים הגדול של פוקט.", ["family"]],
["אומגות הנומן וורלד", "Hanuman World Zipline", "פארק אומגות בין עצי הג׳ונגל.", ["extreme", "family"]],
["מופע פוקט פנטזי", "Phuket FantaSea", "מופע ענק עם פילים, אקרובטיקה וארוחת ערב.", ["shows", "family"]],
["מופע סיימון קברט", "Simon Cabaret", "מופע הקברט המפורסם של פוקט, בפאטונג.", ["shows"]],
["אי הקורל (קו הה)", "Coral Island", "שייט קצר לאי עם שנורקל, אופנועי ים ופאראסייל.", ["sea", "extreme", "family"]],
["איי סימילן", "Similan Islands", "שייט יום לאחד מאתרי השנורקל היפים בעולם. פתוח רק בחלק מהשנה.", ["sea"]],
["טיול אופנועי ים", "Jet Ski Tour", "יציאה מודרכת באופנועי ים לאיים שמסביב לפוקט.", ["sea", "extreme"]],
["מופע סיאם נירמיט", "Siam Niramit Phuket", "מופע על ההיסטוריה והתרבות של תאילנד.", ["shows", "culture"]],
["קרנבל מג׳יק", "Carnival Magic", "פארק אורות ומופעים בערב.", ["shows", "family"]],
],
sam: [
["אי החזירים (קו מדסום)", "Pig Island (Koh Madsum)", "שייט לאי עם חוף לבן וחזירים על החוף, יחד עם שנורקל באיים הסמוכים.", ["sea", "family", "animals"]],
["שמורת אנג טונג", "Ang Thong Marine Park", "שייט יום ל־42 איים, קיאקים ותצפית על הלגונה.", ["sea"]],
["ספארי ג׳יפים בג׳ונגל", "Jungle Jeep Safari", "סיור בג׳יפ להרים, מפלים ותצפיות.", ["extreme", "family"]],
["חוות פילים טיפולית", "Elephant Sanctuary Samui", "האכלה ורחצה של פילים בלי רכיבה.", ["animals", "family"]],
["טרקטורונים (ATV)", "ATV Tour", "רכיבה בשבילי ג׳ונגל במרכז האי.", ["extreme"]],
["קו טאו וקו ננג יואן", "Koh Tao & Koh Nang Yuan", "שייט יום עם שנורקל ותצפית על לשון החול.", ["sea"]],
["יאכטה לחמשת האיים", "5 Islands Yacht Tour", "שייט ביאכטה לאיים בדרום קוסמוי, כולל אי החזירים.", ["sea", "couples"]],
["טיול אופנועי ים לאיים", "Jet Ski Island Tour", "יציאה מודרכת באופנועי ים לאיים הקטנים.", ["sea", "extreme"]],
["אומגות", "Zipline Koh Samui", "אומגות מעל הג׳ונגל.", ["extreme", "family"]],
["טיול דייג", "Fishing Trip", "יציאה לים עם ציוד ודייג מקומי.", ["sea"]],
["פיינטבול", "Paintball", "מתחם פיינטבול לקבוצות.", ["extreme"]],
["קורס בישול תאילנדי", "Thai Cooking Class", "מבשלים כמה מנות ואוכלים אותן בסוף.", ["culture", "couples"]],
],
kbi: [
["שייט ארבעת האיים", "4 Islands Tour", "פרה נאנג, קו פודה, צ׳יקן איילנד ותאלה וואק.", ["sea", "family"]],
["איי פי פי", "Phi Phi Islands from Krabi", "שייט יום לפי פי ולמפרץ מאיה.", ["sea"]],
["איי הונג", "Hong Islands", "לגונה סגורה בין צוקים ומים צלולים.", ["sea"]],
["בריכת האמרלד והמעיינות החמים", "Emerald Pool & Hot Springs", "טיול הג׳ונגל הפופולרי של קראבי. חברות רבות משלבות באותו יום את בריכת האמרלד, מפל המעיינות החמים ומקדש מערת הנמר.", ["family", "culture"]],
["קיאקים במנגרובים", "Mangrove Kayaking", "שיט קיאק בין צוקים ויערות מנגרובים.", ["sea", "family"]],
["מקלט פילים", "Elephant Sanctuary Krabi", "האכלה ורחצה של פילים בלי רכיבה.", ["animals", "family"]],
["שייט שבעת האיים בשקיעה", "7 Islands Sunset & Plankton", "שייט אחר הצהריים, שקיעה ושחייה עם פלנקטון זוהר.", ["sea", "couples"]],
["טרקטורונים (ATV)", "ATV Tour", "רכיבה בשבילי ג׳ונגל ומטעים.", ["extreme"]],
["אי ג׳יימס בונד", "James Bond Island from Krabi", "שייט במפרץ פאנג נגה.", ["sea"]],
["טיפוס צוקים בריילי", "Railay Rock Climbing", "קורס טיפוס לכל הרמות על צוקי הגיר.", ["extreme"]],
],
pha: [
["מסיבת הירח המלא", "Full Moon Party", "מסיבת החוף המפורסמת בהאד רין, בכל חודש סביב הירח המלא.", ["shows"]],
["שמורת אנג טונג", "Ang Thong Marine Park", "שייט יום לשמורה הימית.", ["sea"]],
["טיול יום לקו טאו ולקו ננג יואן", "Koh Tao & Koh Nang Yuan", "שנורקל ותצפית על לשון החול.", ["sea"]],
["מסיבת חצי הירח", "Half Moon Festival", "מסיבה בג׳ונגל, כמה פעמים בחודש.", ["shows"]],
["מסיבת הג׳ונגל", "Jungle Experience", "מסיבת לילה בג׳ונגל ליד בן טאי.", ["shows"]],
["טיול אופנועי ים סביב האי", "Jet Ski Tour Around Koh Phangan", "יציאה מודרכת באופנועי ים.", ["sea", "extreme"]],
["טרקטורונים (ATV)", "ATV Tour", "רכיבה בשבילי ג׳ונגל לתצפיות.", ["extreme"]],
["קורס צלילה", "Scuba Diving Course", "קורס צלילה בסיסי או צלילת היכרות.", ["sea", "extreme"]],
["קורס בישול תאילנדי", "Thai Cooking Class", "מבשלים כמה מנות ואוכלים אותן בסוף.", ["culture", "couples"]],
],
phi: [
["שייט לפי פי ליי ולמפרץ מאיה", "Phi Phi Leh & Maya Bay Boat Tour", "פילה לגון, מפרץ מאיה ושנורקל.", ["sea"]],
["אי במבו", "Bamboo Island", "חוף לבן ומים רדודים, טוב למשפחות.", ["sea", "family"]],
["שייט שקיעה ופלנקטון", "Sunset & Plankton Cruise", "שקיעה מהסירה ושחייה עם פלנקטון זוהר.", ["sea", "couples"]],
["צלילה ושנורקל", "Diving & Snorkeling", "צלילות היכרות וקורסים.", ["sea", "extreme"]],
["קיאק לחוף הקופים", "Monkey Beach Kayak", "חתירה קצרה לחוף עם קופים.", ["sea", "family", "animals"]],
],
cmi: [
["מקלט פילים אתי", "Ethical Elephant Sanctuary", "יום עם פילים: האכלה ורחצה, בלי רכיבה.", ["animals", "family"]],
["אומגות בג׳ונגל", "Jungle Zipline", "מסלול אומגות ארוך בין עצי היער.", ["extreme", "family"]],
["טרקטורונים (ATV)", "ATV Tour", "רכיבה בשבילי הרים וכפרים.", ["extreme"]],
["טיול יום לצ׳יאנג ראי", "Chiang Rai Day Trip", "המקדש הלבן, המקדש הכחול ומשולש הזהב.", ["culture"]],
["טיול יום לדוי אינתנון", "Doi Inthanon Day Trip", "ההר הגבוה בתאילנד, מפלים ופגודות המלך והמלכה.", ["culture"]],
["הספארי הלילי", "Chiang Mai Night Safari", "ספארי לילי ברכבת, עם מופע אורות.", ["family", "animals"]],
["רפטינג במאה טנג", "Mae Taeng Rafting", "רפטינג ושיט ברפסודות במבוק.", ["extreme"]],
["גרנד קניון צ׳יאנג מאי", "Grand Canyon Chiang Mai", "מחצבה מוצפת עם מתקני מים וקפיצות.", ["family", "extreme"]],
["שיעור בישול תאילנדי", "Thai Cooking Class", "ביקור בשוק ובישול כמה מנות.", ["culture", "couples"]],
],
pty: [
["קו לאן", "Koh Larn Island Trip", "שייט לאי עם חופים וספורט ימי.", ["sea", "family"]],
["מקדש האמת", "Sanctuary of Truth", "מבנה עץ מגולף ענק על שפת הים.", ["culture"]],
["גן נונג נוץ׳", "Nong Nooch Tropical Garden", "גנים טרופיים ענקיים ומופעים.", ["family", "culture"]],
["פארק המים קולומביה פיקצ׳רס", "Columbia Pictures Aquaverse", "פארק מים בעיצוב סרטים.", ["family"]],
["חוות פילים טיפולית", "Elephant Sanctuary Pattaya", "האכלה ורחצה של פילים בלי רכיבה.", ["animals", "family"]],
["פארק המים רמאיאנה", "Ramayana Water Park", "פארק מים גדול עם מגלשות לכל הגילים.", ["family"]],
["מופע טיפאני׳ס", "Tiffany's Show", "מופע הקברט המפורסם של פטאיה.", ["shows"]],
["אומגות בפטאיה", "Zipline Pattaya", "מסלול אומגות בג׳ונגל ליד העיר.", ["extreme", "family"]],
["Art in Paradise", "Art in Paradise 3D Museum", "מוזיאון ציורי תלת־ממד לתמונות.", ["family"]],
["ריפליס", "Ripley's Believe It or Not!", "מוזיאון מוזרויות ואטרקציות.", ["family"]],
["מיני סיאם", "Mini Siam", "מודלים מוקטנים של אתרים מפורסמים.", ["family"]],
["גן החיות הפתוח קאו קיאו", "Khao Kheow Open Zoo", "גן חיות פתוח גדול, כשעה מפטאיה.", ["animals", "family"]],
],
};
;
const ROUTE_MAP = {"outline": "M207.6,267.5L207.1,270.5L205.1,269.3L205.6,267.7L206.3,267L207.6,267.5ZM201.5,258.4L201.6,259.1L199.9,258.6L199.2,258.8L197.3,258.7L196.3,254.6L196.4,253.7L197.8,254L199.9,256L200.9,257.4L201.5,258.4ZM64.9,376.9L64.5,379.1L63.2,379L61.7,380.4L61.1,380.6L59.9,376.2L61.2,370.1L62,369.3L62.9,370.9L65.8,371.6L64.6,375.1L64.9,376.9ZM123.2,16.9L122.9,18.6L123.8,19L124.9,18.2L126.4,16.3L128,15.2L129.8,14.9L131.7,16.2L133.7,19.1L135.7,20.8L136.7,20.9L137.4,22.3L137.5,23.5L136.5,26.2L134.9,29.3L132.5,33.2L133.3,36.4L136.5,39L140.3,40.6L144.3,40.2L146.4,39.4L148.2,38.1L149.8,37.5L151.9,37.4L158.3,38.3L160.2,39.2L160.5,41L159.7,45.6L160.7,49L162.5,52.5L162.7,55.8L160.5,61.1L158.6,66.2L156.6,68.6L155.1,70.2L154.6,71.3L154.7,72.3L156.2,73.8L157.7,75.8L158.1,77.7L157.9,80L156.9,83.1L153,90L149.9,96.2L151.5,97.4L154.6,98.3L156.6,99.2L158.7,98.6L163.2,95L167.1,92.3L171.9,89.5L172.2,89.3L176.4,87.3L178.3,85.5L179.3,83.1L180.8,82.2L182.8,82.8L185.2,81.7L188.2,79.2L190.4,78L192,78.2L194.9,79.8L199,82.8L202.6,84.5L205.8,85.1L207.3,86.2L207.3,87.9L208,88.9L209.5,89.4L210.1,89.2L210,88.4L211.4,87.2L214.5,85.7L217.6,84.8L220.7,84.5L222.7,83.3L224.1,80.1L226.1,77.7L227.8,76.6L229.9,76L230.5,75.3L229.5,74.3L229.6,73.3L230.8,72.3L233.5,71.8L237.6,72L242.4,73L247.9,74.9L251.6,75.5L253.3,74.8L256.7,77.8L261.7,84.4L266,89.4L269.6,92.8L273.3,95.4L277.3,97.2L280.1,99.7L282.7,104.4L280.8,110.9L280.3,116.5L280.5,123.3L282.9,128.6L287.3,132.2L289.9,135.2L290.6,137.5L294.1,139.4L300.2,141L302.8,142.5L301.8,143.8L301.7,145.3L302.6,147L304.7,148.5L308.1,149.6L310.2,150.8L310.8,152.1L310.7,154.1L309.9,156.9L308.5,159.1L306.4,160.6L306.2,161.8L305.7,163.7L305.7,167.4L307.1,169.9L307.6,173.1L306.8,175.6L306,180.9L305.9,183L305.2,184.7L303.4,186.4L300.6,188L297.3,189.4L295.2,190.1L294.8,190.4L293.3,192L291.5,193.5L290.1,193.5L289.1,192.7L288.4,191.7L288,189.5L284.9,188.4L281.5,187.7L274.6,188.8L269,189.4L262.7,188.6L256.8,189.6L254.4,189.7L251.6,189.6L248.8,189.6L246.2,189.2L241.4,187.9L239.6,188L235.7,189.1L231.7,189.9L227.8,190.5L222.1,192.8L217.9,196.1L216.7,198.5L214.6,200.9L211.8,204.7L208.1,208.3L205.5,210L206.2,210.9L205.6,212.1L201.6,212.6L198.4,212.9L197.9,213.4L198.2,220.7L199.3,223.5L201.4,226.8L202.7,228.7L203.7,234.1L204,238.7L208.4,241.6L210.9,243.8L212.7,245.7L212.1,247L211,250.7L212,255.5L218.2,265.9L218.8,266.6L218,266.7L217,264.7L213.9,261.3L212.9,257.7L209.3,253.8L207.2,252.2L206.5,253.5L205.4,254.9L201.8,252.9L198.7,250.8L195.8,246.7L195.4,247.6L194.8,248.5L191.6,245.3L188.2,242.7L185.1,241.8L183.2,240.9L181.4,239.5L177.6,238.1L168.1,240.2L156.1,238.6L151.4,240.1L149.5,239.1L148.4,237.4L149.5,234.4L149.7,228.1L151.2,223.7L150.5,220.3L151.2,218.7L151.7,216.6L149.8,215.7L141.3,214L139.5,212.6L137.2,214.2L127,215.1L123.2,216.4L119.6,218.9L118.7,222L120.7,224.1L122.1,227.8L118.4,235.7L117.8,238.1L119.2,247.8L118.6,253.1L116.6,256.7L113.5,259.9L112.2,265.4L109.7,267.9L106.3,273.7L104.1,280.9L102.5,284.2L101.6,290.3L94.7,299.6L93.1,304.8L90.6,306.8L91.5,308.4L91.6,311L90.8,318L90.5,323.8L91.5,326.9L94.8,333.1L94,334.9L93.6,337.4L96.4,338.6L98.4,338.9L109.6,336L113.4,336.7L114.8,339.5L115.8,341.8L117.7,354.6L118.6,357L120.9,359.3L123.4,361.7L124.2,361.3L124.4,360.4L124.6,359.4L126.8,361.8L128.5,366.3L134.4,390.3L136.1,393.3L137.5,396.5L133.9,395L133,389.6L131.9,387.4L130.7,387.1L128.6,387.1L128.5,386.2L130,384.4L129.8,382.3L127.7,380.6L124.4,382L124.5,385.7L126,388.6L131.6,395L133.4,397.7L135.7,398.4L138.9,398L142.9,400.7L145.9,403.3L153.6,407.1L158.2,406.7L163.3,405.8L166.6,406L169.9,407L173.9,410.2L180.2,418.3L190.4,425.1L189.3,426.7L188.9,429.3L184.8,432.7L184.2,434.7L182.7,437.2L179.9,438.5L177.5,438.8L176.1,438.5L175.1,438L173.4,435.7L172.6,434.9L171.9,434.8L166.7,436.4L161.7,438.2L160.8,439.8L159.5,441.7L158,442.5L156.9,442.6L155.8,441.5L153.9,440.1L152.4,438.7L152.8,436.6L155.6,433.4L155.9,431.1L155.6,427.3L154.8,425.1L154,425L152.6,424.6L148.7,425L146.8,422.5L146,419.7L144.7,418.8L143.3,418.2L140.4,419.1L138.2,418.5L130.7,416.2L127.9,412.3L126.4,412.2L125,412.6L124.5,413.5L123.7,417.9L123.1,419.3L114.5,410.4L108.7,406.7L109.5,400L107.7,398.7L105.5,398.6L103.8,396.8L105.3,392.8L103,393.5L99.8,393.4L97.2,392.3L95.2,386.8L94,385.1L91.2,382.3L87.6,382.3L86.5,380.9L86.7,377.4L84.1,375.2L80.7,373.4L77.8,372.4L74.9,366.7L72.6,365.3L70.7,364.1L68,364.9L67.1,366.9L65.3,368.9L63.3,368.7L61.4,367.5L59.1,361.8L58.7,358.3L59.2,351.8L62.1,346L63.6,336.7L66.1,330.8L67.8,328.8L70.1,320.8L74.9,310.6L75.4,308.4L76.4,305.9L77.1,303.6L77.4,299.9L76.7,298L76.7,296.9L77.8,295.6L81.2,293.2L85.9,289.4L91.5,284L97.2,275.8L100.1,271L101.2,269.3L102.5,268.8L104.5,267.2L105.8,265.4L105.9,264.4L102.8,255.5L100.7,252.6L99.7,249.1L99.2,246.7L98.4,244.4L98.8,242.2L97.6,240.9L95.1,239.2L92.5,236.6L90.9,232.5L90.9,230.2L89.2,228.2L88.7,226.1L89.7,224.1L91,222.3L90.8,214.7L90.3,212.4L89.7,208.3L87.9,205.2L85.5,201.6L82.7,198.7L75.5,193.3L70.4,189.7L67.8,186.4L64.6,182.6L62.3,179.9L59.4,176.5L57.9,171.8L57,166.8L57.5,165.2L58.9,164.1L60.7,163.2L62.2,163L66.4,160.7L69.3,160.9L69.9,160.4L70.2,159.4L69.9,154.9L70,148.8L70.5,143.9L71.1,140.6L78.8,136.9L80.4,135.2L81.2,133.5L81.2,131.9L80.6,130.7L79.4,130L74.4,133.2L73.5,132.5L71.2,127.2L70.2,125.5L68.8,123.6L67.3,120.9L67,116.1L65.9,113.8L59.7,108.8L56.9,106.1L53.1,102.3L48.6,97.6L44,93.3L41.8,90.6L41,90L40.8,88.9L42.2,86L41.5,83L39.2,79.1L38.2,76.6L38.5,75.7L37.4,75.3L34.8,75.5L32.3,73.7L29.9,69.8L29.7,69.1L30.5,69.1L33.5,69.8L34.5,69.7L36.6,68.8L39.8,67.8L41.7,67.5L42.4,67L42.6,66.1L41,57.1L41.3,55.2L44.3,51.3L44,47.4L44.8,41.8L48.2,37.9L50.7,36.1L51.5,33.4L52.7,32.8L54.8,33L59.1,35.1L61,35.2L63.6,35.1L66.5,35L67.8,34.8L76.9,32.7L78.9,32.5L80.8,32.8L82.2,32.7L83.6,31.8L84.6,30.1L85.7,24.9L86.4,24L87.5,23.2L89.4,22.7L91.7,22.8L94.6,23.8L96.5,23.8L98.6,23.4L100.4,22.7L101.5,21.8L102.1,20.7L101.6,18.5L100.2,15.9L100.6,15.6L103.1,16.2L106.7,16.8L109.5,16.7L111.3,16.2L113.1,15L115.3,13.8L117.4,14.1L119.1,15.1L123.2,16.9ZM121.5,324.9L121.2,325.4L119.9,324.5L118.9,323.4L118.4,322.1L120.5,322.1L121.5,323.4L121.5,324.9ZM121.4,328.1L121.6,329.7L120.8,331.7L117.7,332.9L116.7,331.3L116.9,328.9L117.4,328.3L120.5,328.4L121.4,328.1ZM107.5,417L106.9,417.1L105.6,414.8L107.2,411.4L108.8,415.6L107.5,417ZM71.1,376L70.7,376.5L69,371L71.5,372.4L71.1,376ZM61.5,343.6L59.5,343.9L59.8,342.3L60.3,341.3L61.2,341.1L61.6,342.8L61.5,343.6ZM87.7,385.9L88.5,389.4L87.3,388.7L86.3,387.2L86.3,385L86.5,384.6L87.7,385.9Z", "pts": {"cmi": [76, 68], "cri": [144, 33], "kan": [83, 195], "bkk": [112, 207], "pty": [175, 231], "cha": [223, 260], "tao": [163, 299], "pha": [187, 324], "sam": [205, 351], "hkt": [48, 373], "kbi": [128, 362], "phi": [65, 407], "udo": [225, 105], "ubo": [271, 187], "pai": [56, 58], "ayu": [123, 187], "hua": [87, 254], "kol": [132, 265], "sok": [79, 350], "lak": [62, 361], "lan": [148, 412], "sme": [196, 247], "kud": [234, 282], "lip": [118, 438], "yao": [92, 378], "skt": [96, 128]}};
;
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
const areaPhoto = (a, place) => {
const p = a.photo;
if (!p) return "";
const alt = place && !a.n.includes(place) ? `${a.n}, ${place}` : a.n;
const license = p.licenseUrl ? `<a href="${esc(p.licenseUrl)}" target="_blank" rel="noopener">${esc(p.license)}</a>` : esc(p.license);
return `<figure class="area-photo"><img src="/${esc(p.path)}" alt="${esc(alt)}" width="800" height="${p.height}" loading="lazy" decoding="async"><figcaption>צילום: <a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(p.artist)}</a> · ${license}</figcaption></figure>`;
};
;
{
const MAIL_URL = "https://formsubmit.co/ajax/rraztours@gmail.com";
const BACKUP_KEY = "595efb22-91b9-42e8-a138-6cac1aabd0cb";
const PHONE = "050-519-2599";
const validPhone = (p) => /^(\+?972|0)5\d{8}$|^(\+?972|0)[2-9]\d{7}$/.test((p || "").replace(/[\s-]/g, ""));
const post = (url, body) =>
fetch(url, {
signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
method: "POST",
headers: { "Content-Type": "application/json", Accept: "application/json" },
body: JSON.stringify(body),
})
.then((r) => r.json())
.then((j) => j.success === true || j.success === "true")
.catch(() => false);
const send = async (subject, data) => {
const results = await Promise.all([
post(MAIL_URL, { _subject: subject, _template: "box", _captcha: "false", ...data }),
post("https://api.web3forms.com/submit", { access_key: BACKUP_KEY, subject, from_name: "מדריך תאילנד RAZ TOURS", ...data }),
]);
return results.some(Boolean);
};
window.rtLead = { send, validPhone };
const measure = (name, params) => {
try {
if (typeof gtag === "function") gtag("event", name, params || {});
if (name === "generate_lead" && typeof window.rtFbTrack === "function") window.rtFbTrack("Lead", { content_name: "callback" });
} catch (e) {}
};
let dialog = null;
let place = "";
let sending = false;
const build = () => {
dialog = document.createElement("dialog");
dialog.className = "cb";
dialog.setAttribute("aria-labelledby", "cb-title");
dialog.innerHTML = `
<form class="cb-form" novalidate>
<button type="button" class="cb-close" aria-label="סגירה">×</button>
<h2 id="cb-title">נחזור אליכם</h2>
<p class="cb-sub">השאירו שם וטלפון, ונחזור אליכם לתכנן את הטיול לתאילנד: טיסות, מלונות ומחיר.</p>
<label>שם<input name="name" autocomplete="name" required /></label>
<label>טלפון<input name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required /></label>
<label>מתי נוסעים וכמה אתם? <small>(לא חובה)</small><input name="note" maxlength="200" /></label>
<p class="cb-error" id="cb-error" role="alert" hidden></p>
<button type="submit" class="btn hot">חזרו אליי</button>
<p class="cb-consent">בשליחה אתם מאשרים ל־RAZ TOURS ליצור איתכם קשר לגבי הטיול. <a href="https://www.raztours.co.il/privacy-info" target="_blank" rel="noopener">מדיניות פרטיות</a></p>
</form>
<div class="cb-done" hidden>
<h2>תודה, קיבלנו!</h2>
<p></p>
<button type="button" class="btn hot cb-ok">סגירה</button>
</div>`;
document.body.appendChild(dialog);
const form = dialog.querySelector("form");
const error = dialog.querySelector(".cb-error");
const done = dialog.querySelector(".cb-done");
const close = () => dialog.close();
dialog.querySelector(".cb-close").addEventListener("click", close);
dialog.querySelector(".cb-ok").addEventListener("click", close);
dialog.addEventListener("click", (e) => {
if (e.target === dialog) close();
});
form.addEventListener("submit", async (e) => {
e.preventDefault();
if (sending) return;
const name = form.elements.name.value.trim();
const phone = form.elements.phone.value.trim();
const note = form.elements.note.value.trim();
const clearInvalid = () =>
[form.elements.name, form.elements.phone].forEach((f) => {
f.removeAttribute("aria-invalid");
f.removeAttribute("aria-describedby");
});
const fail = (text, field) => {
clearInvalid();
error.textContent = text;
error.hidden = false;
if (field) {
field.setAttribute("aria-invalid", "true");
field.setAttribute("aria-describedby", "cb-error");
field.focus();
}
};
if (name.length < 2) return fail("נשמח לדעת איך קוראים לכם", form.elements.name);
if (!validPhone(phone)) return fail("בדקו את מספר הטלפון", form.elements.phone);
error.hidden = true;
clearInvalid();
const btn = form.querySelector("[type=submit]");
sending = true;
btn.disabled = true;
btn.textContent = "שולחים...";
const ok = await send(`חזרו אליי (תאילנד): ${name}`, {
name,
phone: phone.replace(/[\s-]/g, ""),
page: location.pathname,
message: [`בקשה לחזרה טלפונית ממדריך תאילנד`, `עמוד: ${document.title}`, note && `הערה: ${note}`].filter(Boolean).join("\n"),
});
sending = false;
btn.disabled = false;
btn.textContent = "חזרו אליי";
if (!ok) return fail(`משהו השתבש בשליחה. אפשר להתקשר אלינו: ${PHONE}`);
measure("generate_lead", { method: "callback", lead_type: "callback", page_path: location.pathname, placement: place });
done.querySelector("p").textContent = `${name}, נחזור אליכם בהקדם למספר ${phone}.`;
form.hidden = true;
done.hidden = false;
done.querySelector(".cb-ok").focus();
});
};
const open = (from) => {
if (!dialog) build();
place = from || "";
dialog.querySelector("form").hidden = false;
dialog.querySelector(".cb-done").hidden = true;
dialog.querySelector(".cb-error").hidden = true;
dialog.querySelectorAll("[aria-invalid]").forEach((f) => {
f.removeAttribute("aria-invalid");
f.removeAttribute("aria-describedby");
});
if (typeof dialog.showModal === "function") dialog.showModal();
else dialog.setAttribute("open", "");
dialog.querySelector("input").focus();
measure("callback_open", { placement: place, page_path: location.pathname });
};
document.addEventListener("click", (e) => {
const b = e.target.closest("[data-callback]");
if (!b) return;
e.preventDefault();
open(b.dataset.callback);
});
const hero = document.querySelector("header.hero");
if (hero && "IntersectionObserver" in window) {
const fab = document.createElement("button");
fab.type = "button";
fab.className = "cb-fab";
fab.dataset.callback = "fab";
fab.textContent = "חזרו אליי";
fab.hidden = true;
document.body.appendChild(fab);
const seen = new Set();
const watch = new IntersectionObserver((entries) => {
entries.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
fab.hidden = seen.size > 0;
});
watch.observe(hero);
document.querySelectorAll("[data-callback]").forEach((b) => b !== fab && watch.observe(b));
}
}
;
const GUIDE_SLUGS = {
bkk: "bangkok",
hkt: "phuket",
sam: "koh-samui",
kbi: "krabi",
pha: "koh-phangan",
phi: "koh-phi-phi",
cmi: "chiang-mai",
pty: "pattaya",
lak: "khao-lak",
lan: "koh-lanta",
tao: "koh-tao",
cha: "koh-chang",
cri: "chiang-rai",
hua: "hua-hin",
kol: "koh-larn",
sme: "koh-samet",
kud: "koh-kood",
lip: "koh-lipe",
yao: "koh-yao-noi",
skt: "sukhothai",
kan: "kanchanaburi",
pai: "pai",
ayu: "ayutthaya",
sok: "khao-sok",
udo: "udon-thani",
ubo: "ubon-ratchathani",
};
const guideUrl = (id) => `/${GUIDE_SLUGS[id]}/`;
// קישורים מכל מדריך יעד לכתבות הגג של האזור שלו (איים, צפון, סביבת בנגקוק)
const GUIDE_HUBS = [
[["hkt", "phi", "lan", "yao", "lip", "sam", "pha", "tao", "sme", "kol", "cha", "kud"], "/thailand-islands/", "האיים בתאילנד: איזה אי לבחור"],
[["hkt", "kbi", "phi", "lan", "lak", "sok", "yao", "lip"], "/andaman-coast/", "חוף אנדמן: יעדים ומסלול"],
[["sam", "pha", "tao"], "/gulf-islands/", "איי המפרץ: קוסמוי, קופנגן וקו טאו"],
[["cmi", "cri", "pai", "skt"], "/northern-thailand/", "צפון תאילנד: יעדים ומסלול"],
[["pty", "kol", "sme", "cha", "kud"], "/eastern-thailand/", "החוף המזרחי: פטאיה, קו סמט, קו צ׳אנג וקו קוד"],
[["bkk", "ayu", "kan", "hua", "pty", "sme"], "/day-trips-from-bangkok/", "טיולי יום מבנגקוק ויעדים קרובים"],
];
const hubLinks = (id) => {
const links = GUIDE_HUBS.filter(([ids]) => ids.includes(id)).map(([, href, text]) => `<a href="${href}">${text}</a>`);
return links.length ? `<p class="g-more-links">${links.join(" · ")}</p>` : "";
};
// כתבות ההשוואה שכל יעד מופיע בהן. השוואה חדשה ב-tools/build-topics.js (versusPages) מוסיפים גם כאן.
const GUIDE_VS = [
[["ayu", "kan"], "ayutthaya-or-kanchanaburi", "איותאיה או קנצ׳נבורי"],
[["sok", "lak"], "khao-sok-or-khao-lak", "קאו סוק או קאו לאק"],
[["hkt", "sam"], "phuket-or-koh-samui", "פוקט או קוסמוי"],
[["kbi", "hkt"], "krabi-or-phuket", "קראבי או פוקט"],
[["pha", "sam"], "koh-phangan-or-koh-samui", "קופנגן או קוסמוי"],
[["bkk", "cmi"], "bangkok-or-chiang-mai", "בנגקוק או צ׳יאנג מאי"],
[["phi", "kbi"], "koh-phi-phi-or-krabi", "קו פי פי או קראבי"],
[["pty", "hua"], "pattaya-or-hua-hin", "פטאיה או הואה הין"],
[["lan", "phi"], "koh-lanta-or-koh-phi-phi", "קו לנטה או קו פי פי"],
[["sme", "cha"], "koh-samet-or-koh-chang", "קו סמט או קו צ׳אנג"],
[["cmi", "cri"], "chiang-mai-or-chiang-rai", "צ׳יאנג מאי או צ׳יאנג ראי"],
[["tao", "pha"], "koh-tao-or-koh-phangan", "קו טאו או קופנגן"],
[["lak", "hkt"], "khao-lak-or-phuket", "קאו לאק או פוקט"],
[["lip", "lan"], "koh-lipe-or-koh-lanta", "קו ליפה או קו לנטה"],
[["kud", "cha"], "koh-kood-or-koh-chang", "קו קוד או קו צ׳אנג"],
[["hua", "sme"], "hua-hin-or-koh-samet", "הואה הין או קו סמט"],
[["yao", "lan"], "koh-yao-noi-or-koh-lanta", "קו יאו נוי או קו לנטה"],
[["kbi", "lan"], "krabi-or-koh-lanta", "קראבי או קו לנטה"],
[["sam", "tao"], "koh-samui-or-koh-tao", "קוסמוי או קו טאו"],
[["hkt", "phi"], "phuket-or-koh-phi-phi", "פוקט או קו פי פי"],
[["cmi", "pai"], "chiang-mai-or-pai", "צ׳יאנג מאי או פאי"],
[["sam", "kbi"], "koh-samui-or-krabi", "קוסמוי או קראבי"],
[["pai", "cri"], "pai-or-chiang-rai", "פאי או צ׳יאנג ראי"],
];
const GUIDE_ROUTE_IDS = ["bkk", "hkt", "kbi", "lan", "phi", "sam", "pha", "tao", "cmi", "cri", "hua", "pty", "cha"];
const vsLinks = (id, nm) => {
const links = GUIDE_VS.filter(([ids]) => ids.includes(id)).map(([, slug, text]) => `<a href="/${slug}/">${text}?</a>`);
if (GUIDE_ROUTE_IDS.includes(id)) links.push(`<a href="/thailand-itineraries/">מסלולים עם ${nm}</a>`);
if (!links.length) return "";
if (GUIDE_VS.some(([ids]) => ids.includes(id))) links.push(`<a href="/thailand-comparisons/">כל ההשוואות</a>`);
return `<p class="g-vs-title"><b>מתלבטים?</b> השוואות ומסלולים עם ${nm}:</p><nav class="guide-articles g-vs" aria-label="השוואות ומסלולים עם ${nm}">${links.join("")}</nav>`;
};
// כתבות הנושא שבהן לכל יעד יש פרק משלו (לפי ה-slug של המדריך). כשיעד נוסף לכתבת נושא, מוסיפים אותו גם כאן.
const GUIDE_THEMES = [
["temples-in-thailand", "מקדשים ב", ["bangkok", "chiang-mai", "chiang-rai", "ayutthaya", "sukhothai", "phuket", "koh-samui", "krabi", "koh-lanta", "pattaya", "hua-hin", "pai", "ubon-ratchathani"]],
["nature-in-thailand", "טבע ב", ["khao-sok", "kanchanaburi", "chiang-mai", "pai", "krabi", "koh-samui", "koh-phangan", "koh-chang", "koh-phi-phi", "koh-lanta", "ubon-ratchathani", "udon-thani", "khao-lak", "koh-kood"]],
["snorkeling-and-diving-in-thailand", "שנורקלינג ב", ["koh-tao", "koh-lipe", "koh-phi-phi", "koh-lanta", "phuket", "khao-lak", "krabi", "koh-samui", "koh-phangan", "koh-chang", "koh-larn", "koh-samet", "koh-kood"]],
["beaches-in-thailand", "החופים ב", ["phuket", "koh-phi-phi", "krabi", "koh-lipe", "koh-lanta", "koh-samui", "koh-phangan", "koh-tao", "koh-chang", "koh-kood", "koh-samet", "koh-larn", "koh-yao-noi"]],
["markets-in-thailand", "שווקים ב", ["bangkok", "chiang-mai", "hua-hin", "phuket", "krabi", "pattaya", "chiang-rai", "koh-phangan", "udon-thani", "ayutthaya", "khao-lak", "koh-lipe"]],
["sunsets-and-viewpoints-in-thailand", "שקיעות ותצפיות ב", ["phuket", "koh-phi-phi", "koh-tao", "koh-phangan", "pai", "koh-lipe", "pattaya", "koh-samui", "krabi", "koh-lanta", "koh-chang", "kanchanaburi", "ubon-ratchathani", "udon-thani", "ayutthaya", "khao-lak", "koh-samet", "koh-kood", "sukhothai"]],
["nightlife-in-thailand", "חיי לילה ב", ["bangkok", "phuket", "koh-phangan", "pattaya", "koh-samui", "koh-phi-phi", "koh-tao", "chiang-mai", "krabi", "koh-chang", "chiang-rai", "hua-hin", "pai", "ubon-ratchathani", "khao-lak", "koh-samet", "koh-lipe"]],
];
const themeLinks = (id, nm) => {
const slug = GUIDE_SLUGS[id];
const links = GUIDE_THEMES.filter(([, , slugs]) => slugs.includes(slug)).map(([page, label]) => `<a href="/${page}/#${slug}">${label}${nm}</a>`);
links.push(`<a href="/day-trips-in-thailand/#${slug}">טיולי יום מ${nm}</a>`, `<a href="/things-to-do-in-thailand/">אטרקציות בכל תאילנד</a>`);
return `<nav class="guide-articles g-vs g-themes" aria-label="עוד על ${nm}">${links.join("")}</nav>`;
};
function guideContent(id) {
const d = byId[id];
const g = GUIDES[id];
if (!d || !g) return null;
const SHOW = 6;
const list = (rows, photos = {}, more = "") => {
const card = ([title, description]) => {
const photo = photos[title] || tourShots[title];
const figure = photo
? `<figure class="g-attraction-photo"><img src="/${esc(photo.path)}" width="1000" height="${photo.height}" alt="${esc(title)}" loading="lazy" decoding="async"><figcaption>צילום: ${esc(photo.artist)} · ${esc(photo.license)}</figcaption></figure>`
: "";
const fee = isPaid(id, title) ? `<span class="paid-tag">בתשלום</span>` : "";
const en = attrEn(title) ? `<span class="attr-en" lang="en" dir="ltr">${esc(attrEn(title))}</span>` : "";
return `<div>${figure}<h3>${esc(title)}${fee}</h3>${en}<p>${esc(description)}</p></div>`;
};
if (!more || rows.length <= SHOW + 1) return `<div class="g-list">${rows.map(card).join("")}</div>`;
return `<div class="g-list">${rows.slice(0, SHOW).map(card).join("")}</div><details class="g-more"><summary>${esc(more)} (${rows.length - SHOW} נוספות)</summary><div class="g-list">${rows.slice(SHOW).map(card).join("")}</div></details>`;
};
const photos = GUIDE_PHOTOS[id] || {};
// תמונה לאטרקציה בתשלום, אם יש (TOUR_PHOTOS או תמונה קיימת באותו שם)
const tourShots = Object.assign({}, ...Object.values(photos));
const tourFigure = (title) => {
const p = tourShots[title];
return p ? `<figure class="g-attraction-photo"><img src="/${esc(p.path)}" width="1000" height="${p.height || 667}" alt="${esc(title)}" loading="lazy" decoding="async"><figcaption>צילום: ${esc(p.artist)} · ${esc(p.license)}</figcaption></figure>` : "";
};
const bullets = (rows) => `<ul class="g-bullets">${rows.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const areas = AREAS[id];
const paid = paidActivities[id] || [];
const warning = `<p class="travel-warning">לפני הנסיעה בדקו את <a href="https://www.gov.il/he/pages/thailand1" target="_blank" rel="noopener noreferrer">אזהרת המסע העדכנית לתאילנד באתר המטה לביטחון לאומי</a>.</p>`;
const nm = d.name.split(" · ")[0];
// כותרות h2 עם שם היעד (לחיפוש בגוגל: "אטרקציות בקוסמוי", "טיולי יום מפוקט"). בתפריט העמוד נשארת הכותרת הקצרה.
const H2 = {
overview: `${nm} בקצרה`,
getting: `איך מגיעים ל${nm} ואיך מתניידים`,
see: `מה חובה לראות ב${nm}`,
families: `${nm} עם ילדים`,
couples: `${nm} לזוגות`,
trips: `טיולי יום מ${nm}`,
tickets: `אטרקציות ב${nm}`,
food: `מסעדות ואוכל ב${nm}`,
shop: `קניות ושווקים ב${nm}`,
kosher: d.chabad ? `כשר וחב״ד ב${nm}` : `אוכל כשר ב${nm}`,
plan: `מסלול מומלץ ב${nm}`,
tips: `טיפים ל${nm}`,
};
const sections = [
[
"overview",
"סקירה",
g.intro.map((p) => `<p class="g-lead">${esc(p)}</p>`).join("") +
`<dl class="g-facts">${[["למי מתאים", d.aud], ...g.facts].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` +
hubLinks(id) +
vsLinks(id, esc(nm)),
],
["when", `מתי לטוס ל${nm}`, bullets(g.when) + `<p class="g-more-links"><a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד: כל החודשים</a></p><nav class="guide-articles month-chips" aria-label="תאילנד לפי חודש"><a href="/thailand-in-january/">ינואר</a><a href="/thailand-in-february/">פברואר</a><a href="/thailand-in-march/">מרץ</a><a href="/thailand-in-april/">אפריל</a><a href="/thailand-in-may/">מאי</a><a href="/thailand-in-june/">יוני</a><a href="/thailand-in-july/">יולי</a><a href="/thailand-in-august/">אוגוסט</a><a href="/thailand-in-september/">ספטמבר</a><a href="/thailand-in-october/">אוקטובר</a><a href="/thailand-in-november/">נובמבר</a><a href="/thailand-in-december/">דצמבר</a></nav>`],
["getting", "איך מגיעים ואיך מתניידים", list(g.getting) + `<p class="g-more-links"><a href="/flights-to-thailand/">טיסות לתאילנד: איך מגיעים מישראל</a> · <a href="/getting-around-thailand/">תחבורה בכל יעדי תאילנד</a> · <a href="/transfers/">מעברים בין היעדים</a></p>`],
[
"areas",
`איפה לישון ב${nm}`,
areas
? `<p class="g-lead">${esc(areas.intro)}</p><div class="area-grid">${areas.areas.map((a) => `<article class="area-card">${areaPhoto(a, nm)}<h3>${esc(a.n)}</h3><p>${esc(a.d)}</p><p class="area-for"><b>מתאים ל:</b> ${esc(a.f)}</p>${a.c ? `<p class="area-note">${esc(a.c)}</p>` : ""}</article>`).join("")}</div>`
: "",
],
["see", "מה חובה לראות", list(g.mustSee, photos.mustSee, `לכל האטרקציות ב${nm}`) + themeLinks(id, esc(nm))],
["families", "למשפחות עם ילדים", list(g.families, photos.families) + ((g.families || []).length ? `<p class="g-more-links"><a href="/thailand-with-kids/">תאילנד עם ילדים: המדריך המלא</a></p>` : "")],
["couples", "לזוגות", list(g.couples, photos.couples) + ((g.couples || []).length ? `<p class="g-more-links"><a href="/thailand-for-couples/">תאילנד לזוגות: המדריך המלא</a></p>` : "")],
["trips", "טיולי יום", list(g.dayTrips, photos.dayTrips) + (id === "bkk" ? `<p class="g-more-links"><a href="/day-trips-from-bangkok/">טיולי יום מבנגקוק: כל הפרטים</a></p>` : `<p class="g-more-links"><a href="/day-trips-in-thailand/">טיולי יום בתאילנד: לאן יוצאים מכל יעד</a></p>`)],
[
"tickets",
"אטרקציות בתשלום",
(typeof TOURS !== "undefined" && TOURS[id]) || paid.length
? ((rows) => {
const top = typeof toursTop === "function" ? toursTop(id) : 4;
if (rows.length <= top + 1) return `<div class="g-list">${rows.join("")}</div>`;
return `<div class="g-list">${rows.slice(0, top).join("")}</div><details class="g-more"><summary>כל האטרקציות ב${esc(nm)} (${rows.length - top} נוספות)</summary><div class="g-list">${rows.slice(top).join("")}</div></details>`;
})(((typeof TOURS !== "undefined" && TOURS[id]) || paid).map(([n, en, x]) => (TOURS[id] ? [n, en, x] : [n, attrEn(n), en])).map(([n, en, x]) => `<div>${tourFigure(n)}<h3>${esc(n)}</h3>${en ? `<span class="attr-en" lang="en" dir="ltr">${esc(en)}</span>` : ""}<p>${esc(x)}</p></div>`)) + `<p><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent(`שלום RAZ TOURS! אשמח להזמין אטרקציות ב${nm}`)}" target="_blank" rel="noopener">להזמנת אטרקציות ב${esc(nm)}: דברו עם הצוות שלנו</a></p>`
: "",
],
["food", "מסעדות", bullets(g.food) + `<p class="g-more-links"><a href="/food-in-thailand/">אוכל בתאילנד: מנות ומסעדות בכל יעד</a></p>` + (g.foodPhotos ? `<div class="g-food-photos">${g.foodPhotos.map((f) => `<figure><img src="/${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" width="828" height="488"><figcaption>${esc(f.alt)}</figcaption></figure>`).join("")}</div>` : "") + (g.foodNav ? `<p class="g-food-nav"><b>${esc(g.foodNav.n)}: ניווט</b> <a class="btn ghost-dark" href="https://waze.com/ul?q=${encodeURIComponent(g.foodNav.q)}&navigate=yes" target="_blank" rel="noopener">Waze</a> <a class="btn ghost-dark" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g.foodNav.q)}" target="_blank" rel="noopener">Google Maps</a>${g.foodNav.site ? ` <a class="btn ghost-dark" href="${esc(g.foodNav.site)}" target="_blank" rel="noopener">לאתר המסעדה</a>` : ""}</p>` : "")],
["shop", "קניות", g.shop ? bullets(g.shop) + `<p class="g-more-links"><a href="/shopping-in-thailand/">שופינג בתאילנד: שווקים וקניונים בכל יעד</a></p>` : ""],
[
"kosher",
d.chabad ? "כשר וחב״ד" : "כשר",
`<p class="g-lead">${esc(g.kosher)}</p><a class="btn ghost-dark" href="/kosher/">לרשימת הכשר המלאה</a>`,
],
[
"hotels",
`מלונות מומלצים ב${nm}`,
d.hotels.length
? `<p class="hotels-all"><b>אלה רק חלק מהאפשרויות.</b> אנחנו מזמינים כמעט כל מלון ב${esc(nm)} ובכל תאילנד. יש לכם מלון בראש? כתבו לנו ונבדוק עבורכם.</p><div class="g-hotels">${d.hotels.map((h) => `<article class="area-card">${h.photo ? `<img src="/${esc(h.photo)}" alt="${esc(h.n)}" loading="lazy">` : ""}<h3 dir="auto">${esc(h.n)}</h3><p>${esc(h.t)}</p>${h.stars ? `<p class="area-for">${h.stars} כוכבים</p>` : ""}<a href="${esc(hotelBookingUrl(h))}">${hotelLinkText(h)}</a></article>`).join("")}</div>`
: "",
],
["plan", "מסלול מומלץ", list(g.itinerary) + `<p class="g-more-links"><a href="/how-many-days-in-thailand/">כמה ימים צריך בכל יעד בתאילנד</a></p>`],
["tips", "טיפים חשובים", bullets(g.tips) + warning + `<p class="g-more-links"><a href="/thailand-travel-tips/">טיפים לתאילנד: מה חשוב לדעת בכל יעד</a></p>`],
].filter(([, , b]) => b);
const c = D.credits[id];
return {
title: `מדריך ${d.name} לישראלים: איפה לישון, מה לעשות ומתי לטוס | RAZ TOURS`,
description:
`${g.tagline}. מדריך מלא ל${d.name}: אזורים ומלונות, אטרקציות, כשר, מסלול מומלץ וטיפים מ־RAZ TOURS.`.slice(
0,
160,
),
name: d.name,
tagline: g.tagline,
image: img(id),
credit: c ? `${c.caption} · ${c.artist} · ${c.license}` : "",
toc: [...sections.filter(([sid]) => sid === "overview"), ...sections.filter(([sid]) => sid === "food" || sid === "kosher"), ...sections.filter(([sid]) => !["overview", "food", "kosher"].includes(sid))].map(([sid, t]) => `<a href="#${sid}">${esc(t)}</a>`).join(""),
body:
sections
.map(([sid, t, b]) => `<section class="g-sec" id="${sid}"><h2>${esc(H2[sid] || t)}</h2>${b}</section>`)
.join("") +
`<section class="g-sec g-cta"><h2>רוצים את ${esc(nm)} בטיול שלכם?</h2><p>הצוות של RAZ TOURS יבנה איתכם מסלול עם טיסות, מלונות ומחיר.</p>
<div class="contact-row"><a class="btn hot" href="/#quiz">בנו מסלול במדריך</a><button type="button" class="btn call-me" data-callback="guide-end">חזרו אליי</button><a class="btn call-me" href="tel:+972505192599">התקשרו: 050-519-2599</a><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent(`שלום RAZ TOURS, אשמח לעזרה בתכנון טיול שכולל את ${d.name}`)}">כתבו לנו בוואטסאפ</a></div></section>`,
};
}
if (typeof module !== "undefined") module.exports = { guideContent, GUIDE_SLUGS };
;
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
body = `<div class="opts">${BUDGETS.map(([t], i) => `<button type="button" class="chip" data-bud="${i}" aria-pressed="${budgetPick === i}">${t}</button>`).join("")}</div><p class="scope-q">מה להכין לכם?</p><div class="opts">${SCOPES.map((t, i) => `<button type="button" class="chip" data-scope="${i}" aria-pressed="${tripScope === i}">${t}</button>`).join("")}</div><label class="trip-notes">משהו חשוב שנדע? <span>חג, סדר יעדים, טיסות, גילאי הילדים (לא חובה)</span><textarea id="trip-notes" rows="3" maxlength="600">${esc(tripNotes)}</textarea></label>`;
} else {
body = `<div class="opts${q.o.length >= 8 ? " opts-grid" : ""}">${q.o.map((t, i) => `<button class="opt" data-i="${i}" aria-pressed="${q.multi ? (a || []).includes(i) : a === i}">${t}</button>`).join("")}</div>`;
}
if (step === 0) {
const group = travelers ?? { adults: "", children: "0", rooms: "" };
body += `<div class="trip-fields"><label>מבוגרים (מגיל 12) <input type="number" id="adults" min="1" max="99" required value="${group.adults}"></label><label>ילדים (עד גיל 12) <input type="number" id="children" min="0" max="30" required value="${group.children}"></label><label>כמה חדרים? <input type="number" id="rooms" min="1" max="40" placeholder="לא חובה" value="${group.rooms ?? ""}"></label></div>`;
}
if (step === 2 && A[2] != null) {
// אחרי בחירת חודש נפתח לוח שנה על אותו חודש. התאריכים לא חובה.
const [from, to] = monthRange(A[2]);
body += `<div class="trip-date-choice month-dates"><p><b>יש לכם כבר תאריכים ב${MONTHS[A[2]]}?</b> בחרו בלוח השנה (לא חובה)</p><div class="trip-fields"><label>תאריך הגעה לתאילנד <input type="date" id="arrival" min="${from}" max="${to}" value="${tripDates?.arrival ?? ""}"></label><label>תאריך יציאה מתאילנד <input type="date" id="departure-date" min="${from}" value="${tripDates?.departure ?? ""}"></label></div></div>`;
}
if (step === 1)
body += `<details class="trip-date-choice" open><summary>כבר יש לכם תאריכים? הזינו אותם כאן</summary><div class="trip-fields"><label>תאריך הגעה לתאילנד <input type="date" id="arrival" value="${tripDates?.arrival ?? ""}"></label><label>תאריך יציאה מתאילנד <input type="date" id="departure-date" value="${tripDates?.departure ?? ""}"></label></div></details>`;
const last = step === Q.length - 1;
$("qbox").innerHTML =
`<div class="prog">${Q.map((_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>
<div class="qn">שאלה ${step + 1} מתוך ${Q.length}</div><h3 class="q">${q.q}</h3>${body}
<div class="qnav"><button class="link" id="back" ${step ? "" : "hidden"}>→ חזרה</button>
${q.multi || q.budget || step <= 1 || (step === 2 && A[2] != null) ? `<button class="btn hot" id="next">${last ? "הציגו לי מסלול" : "המשך"}</button>` : ""}
${q.budget ? `<button class="btn ghost" id="own-plan">רוצים מסלול משלכם?</button>` : ""}</div>
<p class="q-error" id="quiz-error" role="alert" hidden></p>
<a class="q-wa" target="_blank" rel="noopener" href="${quizWaHref()}">מעדיפים שנבנה לכם? שלחו לצוות שלנו את הפרטים בוואטסאפ</a>`;
saveState();
}
function monthRange(m) {
const now = new Date();
const y = m < now.getMonth() ? now.getFullYear() + 1 : now.getFullYear();
const pad = (n) => String(n).padStart(2, "0");
const last = new Date(y, m + 1, 0).getDate();
return [`${y}-${pad(m + 1)}-01`, `${y}-${pad(m + 1)}-${pad(last)}`];
}
function quizWaHref() {
const L = ["שלום RAZ TOURS! אשמח שתבנו לי מסלול לתאילנד 🇹🇭", "", ...tripDetailLines(), "", `מס׳ פנייה: ${routeCode}`];
return `https://wa.me/972505192599?text=${encodeURIComponent(L.join("\n"))}`;
}
function quizError(message) {
$("quiz-error").textContent = message;
$("quiz-error").hidden = false;
}
$("qbox").addEventListener("click", (e) => {
if (e.target.classList?.contains("q-wa")) e.target.href = quizWaHref();
const o = e.target.closest(".opt"),
q = Q[step];
if (o) {
if (once("rt_start")) track("route_start", { route_type: "recommended" });
const i = +o.dataset.i;
if (step <= 1) {
A[step] = i;
$("quiz-error").hidden = true;
if (step === 0) {
const adults = $("adults");
if (i === 0) adults.value = 2;
else if (i === 3) adults.value = 1;
else if (i === 1 && !adults.value) adults.value = 2;
}
o.parentElement
.querySelectorAll(".opt")
.forEach((b) => b.setAttribute("aria-pressed", String(b === o)));
saveState();
return;
}
if (step === 2) {
if (A[2] !== i) tripDates = null;
A[2] = i;
renderQ();
const arrival = $("arrival");
arrival?.focus({ preventScroll: true });
try { arrival?.showPicker?.(); } catch (err) {}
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
step = step === 3 && tripDates && tripDates.fromStep !== 2 ? 1 : Math.max(0, step - 1);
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
if (![$("adults"), $("children")].every((field) => field.reportValidity())) return;
const rooms = $("rooms").valueAsNumber;
travelers = {
adults: $("adults").valueAsNumber,
children: $("children").valueAsNumber,
rooms: rooms >= 1 ? rooms : null,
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
if (step === 2) {
const arrival = $("arrival").value,
departure = $("departure-date").value;
if (arrival || departure) {
const nights = (Date.parse(departure) - Date.parse(arrival)) / 86400000;
if (!Number.isInteger(nights) || nights < 1 || nights > 365) {
quizError("בחרו גם תאריך הגעה וגם תאריך יציאה, אחרי תאריך ההגעה. אפשר גם להשאיר את שניהם ריקים.");
return;
}
tripDates = { arrival, departure, nights, fromStep: 2 };
} else tripDates = null;
}
if (q.budget) {
tripNotes = ($("trip-notes")?.value || "").trim();
if (budgetPick === null) {
quizError("בחרו טווח תקציב.");
return;
}
if (tripScope === null) {
quizError("בחרו אם להכין חבילה מלאה עם טיסות או רק בתי מלון.");
return;
}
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
if (typeof pickedDestinations === "function") s += pickedDestinations().filter((id) => ids.includes(id)).length * 40;
for (const d of stops) {
if (d.id !== "bkk") {
s += d.tags.filter((t) => want.includes(t)).length * 3 + season(d, m) * 2;
}
if ((party === 1 || party === 4) && ["phi", "tao", "pha"].includes(d.id)) s -= 4;
if ((party === 0 || party === 2 || party === 3) && ["phi", "pha", "tao"].includes(d.id)) s += 1;
if ((party === 1 || party === 4) && ["hkt", "sam", "hua", "kbi", "lan"].includes(d.id)) s += 1;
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
.slice(0, 2);
const wanted = typeof pickedDestinations === "function" ? pickedDestinations() : [];
options.forEach((o) => {
const missing = wanted.filter((id) => !o.ids.includes(id) && byId[id]);
if (!missing.length || o.ids.length + missing.length > total) return;
const at = o.ids[0] === "bkk" ? 1 : 0;
o.ids = [...o.ids.slice(0, at), ...missing, ...o.ids.slice(at)];
o.txt = `${o.txt} הוספנו את ${missing.map((id) => byId[id].name).join(" ו")} כי בחרתם בהם.`;
});
chosenHotels.clear();
pick = 0;
usePick(total);
const m = A[2] == null ? "" : MONTHS[A[2]];
$("qbox").innerHTML = `<div class="prog">${Q.map(() => `<i class="on"></i>`).join("")}</div>
<h3 class="q" style="margin:0">הנה המסלול שהכי מתאים לכם${m ? ` ל${m}` : ""}</h3>
<div class="qnav"><button class="link" id="again">↺ לענות שוב</button></div>`;
requestAnimationFrame(() => ($("rc-send") || $("plan")).scrollIntoView({ behavior: "smooth", block: "center" }));
}
function usePick(total) {
const o = options[pick];
if (total !== undefined) options.forEach(option => { option.recommendedNights = total; });
plan = o.draft?.map(stop => ({...stop})) ?? allocate(o.ids, o.recommendedNights ?? tripNights());
why = o.txt;
renderPlan();
}
$("qbox").addEventListener("click", (e) => {
if (e.target.id === "again") {
step = 0;
A.fill(null);
travelers = null;
tripDates = null;
tripScope = null;
tripNotes = "";
setBudget(null);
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
saveState();
});
$("qbox").addEventListener("click", (e) => {
const b = e.target.closest("[data-bud]");
if (!b) return;
setBudget(+b.dataset.bud);
$("quiz-error").hidden = true;
b.parentElement
.querySelectorAll("[data-bud]")
.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
saveState();
});
$("qbox").addEventListener("input", (e) => {
if (e.target.id !== "trip-notes") return;
tripNotes = e.target.value.trim();
saveState();
});
;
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
;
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
const nightsLabel = (n) => (n === 1 ? "לילה אחד" : `${n} לילות`);
function renderPlan() {
const el = $("plan");
if (!plan.length) {
el.innerHTML = `<h3>עדיין אין מסלול</h3><p class="empty">ענו על השאלון למעלה, או לחצו על "הרכיבו מסלול בהתאמה אישית" ובחרו את היעדים, והמסלול ייבנה כאן.</p>`;
return;
}
const total = plan.reduce((t, x) => t + x.n, 0);
const target = options.length ? lodgingTarget(total) : null;
const alts = renderRouteComparison(total);
el.innerHTML = `<h3>${plan.map((x) => byId[x.id].name).join(" · ")}</h3>
<p class="why">${esc(why || "מסלול שבניתם בעצמכם. אפשר לשנות לילות, סדר ויעדים.")}</p>${target === null ? "" : `<p class="lodging-note">מלון שמסומן כהצעה מתאים לרמת התקציב המשוערת. בחרו אותו כדי להוסיף אותו למסלול.</p>`}${alts}
<p class="sr-only" id="plan-status" role="status" aria-live="polite"></p>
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
const stops = $("plan").querySelector(".rc-days");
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
const removed = k.rm != null ? plan.splice(+k.rm, 1)[0] : null;
if (k.p == null && k.m == null && !removed) return;
if (!plan.length) options = [];
renderPlan();
syncCards();
if (removed) {
toast(`${byId[removed.id].name} הוסר מהמסלול`);
($("plan").querySelector(`[data-rm="${Math.min(+k.rm, plan.length - 1)}"]`) || $("start-quiz"))?.focus({preventScroll:true});
return;
}
const action = k.p != null ? "p" : "m";
const i = +k[action];
($("plan").querySelector(`[data-${action}="${i}"]:not([disabled])`) || $("plan").querySelector(`[data-${action === "p" ? "m" : "p"}="${i}"]`))?.focus({preventScroll:true});
$("plan-status").textContent = `${byId[plan[i].id].name}: ${nightsLabel(plan[i].n)}`;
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
function refreshPlanMessage() {
if (!plan.length || !$("message-text")) return;
const total = plan.reduce((sum, stop) => sum + stop.n, 0);
$("route-review-content").innerHTML = renderRouteReview(total);
const text = message(total);
$("message-text").textContent = text;
$("plan-wa").href = "https://wa.me/972505192599?text=" + encodeURIComponent(text);
}
;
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
;
for (const destination of D.dest) {
const tourRows =
TOURS[destination.id] ||
(PAID[destination.id] || []).map((t) => [t, attrEn(t), (Object.values(GUIDES[destination.id] || {}).flat().find((x) => Array.isArray(x) && x[0] === t) || [])[1] || "", []]);
if (tourRows.length) {
const shots = Object.assign({}, ...Object.values(GUIDE_PHOTOS[destination.id] || {}));
const cards = tourRows
.map(([title, en, description, cats, photoPath], index) => {
const photo = photoPath ? (typeof photoPath === "string" ? { path: photoPath } : photoPath) : shots[title];
const picture = photo
? `<img src="/${esc(photo.path)}" alt="${esc(title)}" loading="lazy" decoding="async">${photo.artist ? `<small class="photo-credit">צילום: ${esc(photo.artist)} · ${esc(photo.license)}</small>` : ""}`
: "";
const key = `${destination.id}|${title}`;
return `<article class="activity-card tour-card${tourRows.length > toursTop(destination.id) + 1 + 1 && index >= toursTop(destination.id) ? " tour-extra" : ""}" data-cats="${esc((cats || []).join(" "))}">${picture}<h3>${esc(title)}</h3>${en ? `<span class="attr-en" lang="en" dir="ltr">${esc(en)}</span>` : ""}<p>${esc(description)}</p><button type="button" class="pick-btn" data-pick="${esc(key)}" data-title="${esc(title)}" data-dest="${esc(destination.name)}" aria-pressed="false">➕ הוסיפו למסלול</button></article>`;
})
.join("");
const guideLink = GUIDES[destination.id] ? `<a class="activity-all" href="${guideUrl(destination.id)}#see">אתרים חינמיים ועוד ב${esc(destination.name)}: למדריך המלא</a>` : "";
$("activity-list").insertAdjacentHTML(
"beforeend",
`<details data-destination="${destination.id}"><summary>${esc(destination.name)} · ${tourRows.length}</summary><div class="activity-grid">${cards}</div>${tourRows.length > toursTop(destination.id) + 1 ? `<button type="button" class="more-tours" aria-expanded="false" data-label="כל האטרקציות ב${esc(destination.name)} (${tourRows.length})">כל האטרקציות ב${esc(destination.name)} (${tourRows.length})</button>` : ""}${guideLink}</details>`,
);
}
$("stay-list").insertAdjacentHTML(
"beforeend",
`<details data-destination="${destination.id}"><summary>${esc(destination.name)}</summary><div class="activity-grid">${
destination.hotels
.map((hotel) => {
const image = hotel.photo
? `<img src="${esc(hotel.photo)}" alt="${esc(hotel.n)}" loading="lazy">`
: destination.id === "bkk" && hotel.n === "Centara Grand"
? `<img src="photos/centara.jpg" alt="Centara Grand Bangkok" loading="lazy" width="180"><a href="https://commons.wikimedia.org/wiki/File:Centara_Grand_Hotel.jpg">צילום: Tee Meng, נחלת הכלל</a>`
: "";
return `<article class="activity-card hotel-tile">${image}<h3 dir="auto">${esc(hotel.n)}</h3>${hotel.t && hotel.t !== "מלון" ? `<p>${esc(hotel.t)}</p>` : ""}${ratingBadge(hotel)}<a class="hotel-search" href="${esc(hotelBookingUrl(hotel))}">${hotelLinkText(hotel)}</a></article>`;
})
.join("") || "<p>עדיין אין מלונות ברשימה ליעד הזה.</p>"
}</div></details>`,
);
}
$("transfer-destinations").innerHTML = D.dest
.map(
(d) =>
`<details data-destination="${d.id}"><summary>${esc(d.name)}</summary><p>${esc(d.acc)}</p></details>`,
)
.join("");
function destinationFilter(filterId, listId) {
const filter = $(filterId);
const rows = [...$(listId).querySelectorAll("[data-destination]")];
filter.innerHTML = `<div class="library-filter" role="group" aria-label="סינון יעדים"><button type="button" class="chip" data-scope="popular" aria-pressed="true">יעדים פופולריים</button><button type="button" class="chip" data-scope="all" aria-pressed="false">כל היעדים</button><label>בחירת יעד <select><option value="">כל היעדים בקבוצה</option></select></label></div>`;
const select = filter.querySelector("select");
let scope = "popular";
const inScope = (id) => scope === "all" || popularDestinations.has(id);
function update(reset) {
if (reset)
select.innerHTML =
`<option value="">כל היעדים בקבוצה</option>` +
D.dest
.filter((d) => inScope(d.id))
.map((d) => `<option value="${d.id}">${esc(d.name)}</option>`)
.join("");
rows.forEach((row) => {
const id = row.dataset.destination;
row.hidden = !inScope(id) || Boolean(select.value && select.value !== id);
row.open = Boolean(select.value && !row.hidden);
});
}
filter.addEventListener("click", (event) => {
const button = event.target.closest("button[data-scope]");
if (!button) return;
scope = button.dataset.scope;
filter
.querySelectorAll("button")
.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
update(true);
});
select.addEventListener("change", () => update(false));
update(true);
}
destinationFilter("activity-filter", "activity-list");
$("activity-cats").innerHTML = `<div class="library-filter" role="group" aria-label="סינון לפי סוג"><button type="button" class="chip" data-cat="" aria-pressed="true">הכל</button>${Object.entries(TOUR_CATS)
.map(([k, v]) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="false">${v}</button>`)
.join("")}</div>`;
// "כל האטרקציות": פותח וסוגר את שאר האטרקציות של היעד
$("activity-list").addEventListener("click", (e) => {
const b = e.target.closest(".more-tours");
if (!b) return;
const open = b.closest("details").classList.toggle("show-all");
b.setAttribute("aria-expanded", open);
b.textContent = open ? "הציגו פחות" : b.dataset.label;
});
$("activity-cats").addEventListener("click", (e) => {
const b = e.target.closest("[data-cat]");
if (!b) return;
$("activity-cats").querySelectorAll("[data-cat]").forEach((x) => x.setAttribute("aria-pressed", x === b));
const cat = b.dataset.cat;
$("activity-list").classList.toggle("filtering", !!cat);
document.querySelectorAll("#activity-list .tour-card").forEach((card) => (card.hidden = !!cat && !card.dataset.cats.split(" ").includes(cat)));
document.querySelectorAll("#activity-list details").forEach((d) => {
const n = d.querySelectorAll(".tour-card:not([hidden])").length;
d.classList.toggle("no-match", !n);
if (cat && n) d.open = true;
});
});
syncPickButtons();
destinationFilter("stay-filter", "stay-list");
destinationFilter("transfer-filter", "transfer-destinations");
function openSheet(id) {
const d = byId[id],
c = D.credits[id],
s = D.seasons[d.reg];
const on = inPlan(id);
$("sheet").innerHTML =
`<div class="sh-img">${destinationImage(id, c?.caption || d.name, "(max-width: 760px) 100vw, 720px")}<button class="close" id="cls" aria-label="סגירה">✕</button>
${c ? `<span class="credit">${esc(c.caption)} · ${esc(c.artist)} · ${esc(c.license)}</span>` : ""}</div>
<div class="sh"><h3>${d.name}</h3><p>${esc(d.sum)}</p>${typeof GUIDES !== "undefined" && GUIDES[id] ? `<a class="btn hot sh-guide" href="${guideUrl(id)}">למדריך המלא על ${esc(d.name)} ←</a>` : ""}
<dl class="facts">
<div><dt>למי מתאים</dt><dd>${esc(d.aud)}</dd></div>
<div><dt>כמה לילות</dt><dd>${d.hi ? `${d.lo}–${d.hi} לילות` : "מתאים כטיול יום מפטאיה"}</dd></div>
<div><dt>איך מגיעים</dt><dd>${esc(d.acc)}</dd></div>
<div><dt>מתי כדאי</dt><dd>${esc(s[0])}</dd></div>
<div><dt>עונת הגשמים</dt><dd>${esc(s[1])}</dd></div>
<div><dt>בית חב״ד</dt><dd>${d.chabad ? `יש · ${esc(d.chabad)}` : "לא מופיע ברשימה הרשמית"} · <a href="https://chabadthailand.co.il/houses/">חב״ד תאילנד</a></dd></div>
</dl>
<h4>מה עושים ביעד</h4><ul class="hl">${d.hl.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
${d.source ? `<p><a href="${esc(d.source)}">מידע מרשות התיירות של תאילנד</a></p>` : ""}
${d.hotels.length ? `<h4>איפה לנים · ${d.hotels.length} אפשרויות</h4><div class="hotels">${d.hotels.map((h) => `<div class="hotel"><div><b>${esc(h.n)}</b>${ratingBadge(h)}${h.t && h.t !== "מלון" ? `<span>${esc(h.t)}</span>` : ""}</div></div>`).join("")}</div>` : ""}
${d.hi ? `<button class="btn add ${on ? "on" : ""}" id="tog">${on ? "הסירו מהמסלול" : "הוסיפו למסלול שלי +"}</button>` : ""}</div>`;
const dlg = $("sheet");
if (!dlg.open) dlg.showModal();
dlg.scrollTop = 0;
$("cls").onclick = () => dlg.close();
const t = $("tog");
if (t)
t.onclick = () => {
toggleDestination(id);
openSheet(id);
};
}
$("sheet").addEventListener("click", (e) => {
if (e.target === $("sheet")) $("sheet").close();
});
function toast(t) {
const el = $("toast");
el.textContent = t;
el.classList.add("on");
clearTimeout(toast.h);
toast.h = setTimeout(() => el.classList.remove("on"), 1800);
}
;
let openChoice = "";
function stopChoices(d, target) {
const panels = [
["hotel", routeHotelPicker(d, target, true)],
["tours", typeof routeTourPicker === "function" ? routeTourPicker(d) : ""],
].filter(([, html]) => html);
if (!panels.length) return "";
const buttons = panels.map(([kind]) => `<button type="button" class="rc-choice" data-choice="${d.id}-${kind}" aria-controls="rc-panel-${d.id}-${kind}" aria-expanded="false"></button>`);
return `<div class="rc-choices">${buttons.join("")}</div>${panels
.map(([kind, html]) => `<div class="rc-panel" id="rc-panel-${d.id}-${kind}" hidden>${html}<button type="button" class="chip rc-panel-done" data-choice-done>סיימתי</button></div>`)
.join("")}`;
}
function syncStopChoices() {
document.querySelectorAll("#plan .rc-choice").forEach((btn) => {
const [id, kind] = btn.dataset.choice.split("-");
const hotel = chosenHotels.get(id);
const tours = typeof picks === "undefined" ? 0 : [...picks.keys()].filter((k) => k.startsWith(`${id}|`)).length;
const chosen = kind === "hotel" ? !!hotel : tours > 0;
btn.textContent = kind === "hotel" ? hotel || "בחירת מלון" : !tours ? "אטרקציות" : tours === 1 ? "אטרקציה אחת" : `${tours} אטרקציות`;
btn.setAttribute("aria-label", kind === "hotel" ? `מלון ב${byId[id].name}: ${hotel || "עדיין לא נבחר"}` : `אטרקציות ב${byId[id].name}: ${tours || "עדיין לא"} נבחרו`);
btn.dir = kind === "hotel" && hotel ? "auto" : "rtl";
btn.classList.toggle("chosen", chosen);
const open = btn.dataset.choice === openChoice;
btn.setAttribute("aria-expanded", open);
$(btn.getAttribute("aria-controls")).hidden = !open;
});
}
document.addEventListener("click", (e) => {
const btn = e.target.closest("#plan .rc-choice");
const done = e.target.closest("#plan [data-choice-done]");
const hotel = e.target.closest("#plan .rc-panel [data-route-hotel]");
if (btn) openChoice = openChoice === btn.dataset.choice ? "" : btn.dataset.choice;
if (done || hotel?.getAttribute("aria-pressed") === "true") {
const opener = document.querySelector(`#plan [data-choice="${openChoice}"]`);
openChoice = "";
syncStopChoices();
opener?.focus({ preventScroll: true });
if (opener && opener.getBoundingClientRect().top < 140) opener.scrollIntoView({ block: "center" });
}
if (btn || hotel || e.target.closest("[data-pick], #picks-clear")) setTimeout(syncStopChoices);
});
let leadName = "";
let leadPhone = "";
const validPhone = (p) => rtLead.validPhone(p);
let leadSending = false;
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
saveState();
const generalWa = [...document.querySelectorAll('a.btn.wa[href^="https://wa.me/"]:not(#rc-send):not(#plan-wa)')];
generalWa.forEach((a) => {
a.dataset.plainHref ||= a.href;
a.href = a.dataset.plainHref;
});
if (!plan.length) return;
if (!options.length && once("rt_start")) track("route_start", { route_type: "custom" });
const el = $("plan");
el.classList.add("route-card");
const total = plan.reduce((t, x) => t + x.n, 0);
const target = options.length ? lodgingTarget(total) : null;
const head = document.createElement("div");
head.className = "rc-head";
head.innerHTML = `<div class="rc-map-wrap">${routeSvg()}</div>
<div class="rc-summary"><span class="rc-eyebrow">המסלול שלכם בתאילנד</span>
<p class="rc-total">${nightsLabel(total)} · ${plan.length === 1 ? "יעד אחד" : `${plan.length} יעדים`}</p>
${plan.length > 1 ? `<p class="rc-order-hint">גררו את היעדים כדי לשנות את הסדר, ובחרו לכל יעד לילות, מלון ואטרקציות.</p>` : ""}
<ol class="rc-days" tabindex="-1" aria-label="היעדים לפי סדר הנסיעה">${(() => {
let day = 1;
return plan
.map((x, i) => {
const from = day;
const name = esc(byId[x.id].name);
day += x.n;
const many = plan.length > 1;
const grip = many
? `<button type="button" class="rc-grip" aria-label="שינוי המקום של ${name}, כרגע ${i + 1} מתוך ${plan.length}. גררו, או השתמשו בחצים למעלה ולמטה במקלדת"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12"/></svg></button>`
: "";
const arrows = many
? `<div class="rc-arrows"><button type="button" class="rc-move" data-move="-1" aria-label="הזיזו את ${name} מקום אחד קודם"${i ? "" : " disabled"}>↑</button><button type="button" class="rc-move" data-move="1" aria-label="הזיזו את ${name} מקום אחד אחרי"${i < plan.length - 1 ? "" : " disabled"}>↓</button></div>`
: "";
const d = byId[x.id];
const leg = i ? connLabel(plan[i - 1].id, x.id) : `טיסה מישראל לבנגקוק${x.id === "bkk" ? "" : ` ומשם ל${d.name}`}`;
const range = x.n === 1 ? `לילה ${from}` : `לילות ${from}–${day - 1}`;
return `<li class="rc-stop${many ? "" : " rc-solo"}" data-stop="${i}">
<small class="rc-leg">${esc(leg)}</small>
${grip}<div class="rc-name"><b>${name}</b><small>${range}${d.chabad ? " · בית חב״ד" : ""}</small></div>
${stopChoices(d, target)}
<div class="rc-nights"><button type="button" data-m="${i}" aria-label="פחות לילות ב${name}"${x.n > 1 ? "" : " disabled"}>−</button><span><b>${nightsLabel(x.n)}</b><small>מומלץ ${d.lo === d.hi ? d.lo : `${d.lo}–${d.hi}`}</small></span><button type="button" data-p="${i}" aria-label="יותר לילות ב${name}"${x.n < 30 ? "" : " disabled"}>+</button></div>
<div class="rc-tools">${arrows}<button type="button" class="rc-remove" data-rm="${i}" aria-label="הסירו את ${name} מהמסלול" title="הסרה">✕</button></div></li>`;
})
.join("");
})()}</ol>
<a class="rc-add" href="#dest">+ הוספת יעד</a>
${typeof picks !== "undefined" && picks.size ? `<div class="rc-picks"><b>אטרקציות שבחרתם:</b> ${[...picks.values()].map((p) => esc(p.t)).join(" · ")}</div>` : ""}<div id="rc-details"></div><button type="button" class="btn hot rc-send" id="rc-send">שלחו לנו את המסלול</button><p class="rc-send-note">הצוות של RAZ TOURS יחזור אליכם עם טיסות, מלונות ומחיר.</p><p class="rc-consent">בשליחה אתם מאשרים ל־RAZ TOURS ליצור איתכם קשר בנוגע לטיול. <a href="https://www.raztours.co.il/privacy-info" target="_blank" rel="noopener">מדיניות פרטיות</a></p><a class="rc-wa-alt" id="rc-wa" target="_blank" rel="noopener" href="#">מעדיפים וואטסאפ? שלחו לנו את המסלול שם</a><div class="rc-actions"><button type="button" class="rc-link" id="rc-pdf">שמרו כ־PDF</button><button type="button" class="rc-link" id="rc-share">שתפו עם מי שנוסע איתכם</button></div></div>`;
el.prepend(head);
syncStopChoices();
const send = $("rc-wa");
const syncSend = () => {
send.href = `https://wa.me/972505192599?text=${encodeURIComponent(message(total))}`;
if ($("plan-wa")) $("plan-wa").href = send.href;
generalWa.forEach((a) => (a.href = send.href));
};
renderTripDetails(syncSend);
syncSend();
const showMissing = (missing) => {
const box = $("rc-details");
box.querySelector(".rc-d-err").textContent = `חסר: ${missing.join(", ")}`;
box.scrollIntoView({ behavior: "smooth", block: "center" });
box.querySelector("button,input,select")?.focus({ preventScroll: true });
};
const guardSend = (e) => {
const missing = missingTripDetails(false);
if (missing.length) {
e.preventDefault();
showMissing(missing);
return;
}
syncSend();
track("route_sent", { route_code: routeCode, route_type: routeType(), page_path: location.pathname, method: "whatsapp" });
track("generate_lead", { method: "whatsapp", lead_type: "route" });
};
send.addEventListener("click", guardSend);
$("rc-send").addEventListener("click", () => submitLead(total, showMissing));
$("plan-wa")?.addEventListener("click", guardSend);
checkComplete();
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
{
const el = $("plan");
let drag = null;
const rowsOf = () => [...el.querySelectorAll(".rc-stop")];
const focusStop = (i, selector) => {
const row = rowsOf()[i];
(row?.querySelector(`${selector}:not([disabled])`) || row?.querySelector(".rc-grip"))?.focus({ preventScroll: true });
};
const endDrag = (save) => {
if (!drag) return;
const { rows, from, to, moved } = drag;
drag = null;
rows.forEach((row) => {
row.style.transform = "";
row.classList.remove("dragging");
});
el.querySelector(".rc-days")?.classList.remove("sorting");
if (!save || !moved || from === to) return;
moveStop(from, to);
focusStop(to, ".rc-grip");
};
el.addEventListener("pointerdown", (e) => {
const row = e.target.closest(".rc-stop");
if (!row || drag || !e.isPrimary || e.button !== 0 || e.target.closest(".rc-panel, button:not(.rc-grip)")) return;
if (e.pointerType !== "mouse" && !e.target.closest(".rc-grip")) return;
const rows = rowsOf();
const from = rows.indexOf(row);
const boxes = rows.map((r) => ({ top: r.offsetTop, height: r.offsetHeight }));
drag = { rows, row, from, to: from, boxes, id: e.pointerId, startY: e.pageY, moved: false };
row.setPointerCapture(e.pointerId);
});
el.addEventListener("pointermove", (e) => {
if (!drag || e.pointerId !== drag.id) return;
const { rows, row, from, boxes } = drag;
const own = boxes[from];
const last = boxes[boxes.length - 1];
const dy = Math.min(Math.max(e.pageY - drag.startY, boxes[0].top - own.top), last.top + last.height - own.top - own.height);
if (!drag.moved) {
if (Math.abs(dy) < 5) return;
drag.moved = true;
row.classList.add("dragging");
row.parentElement.classList.add("sorting");
}
let to = from;
boxes.forEach((b, i) => {
const middle = b.top + b.height / 2;
if (i > from && own.top + own.height + dy > middle) to = Math.max(to, i);
if (i < from && own.top + dy < middle) to = Math.min(to, i);
});
drag.to = to;
rows.forEach((r, i) => {
const shift = i === from ? dy : i > from && i <= to ? -own.height : i < from && i >= to ? own.height : 0;
r.style.transform = shift ? `translateY(${shift}px)` : "";
});
});
el.addEventListener("pointerup", (e) => drag?.id === e.pointerId && endDrag(true));
el.addEventListener("pointercancel", (e) => drag?.id === e.pointerId && endDrag(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && endDrag(false));
el.addEventListener("click", (e) => {
const btn = e.target.closest(".rc-move");
if (!btn) return;
const to = +btn.closest(".rc-stop").dataset.stop + +btn.dataset.move;
moveStop(to - +btn.dataset.move, to);
focusStop(to, `[data-move="${btn.dataset.move}"]`);
});
el.addEventListener("keydown", (e) => {
if (drag || !e.target.closest(".rc-grip") || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
e.preventDefault();
const from = +e.target.closest(".rc-stop").dataset.stop;
const to = from + (e.key === "ArrowUp" ? -1 : 1);
if (!plan[to]) return;
moveStop(from, to);
focusStop(to, ".rc-grip");
});
}
function checkComplete() {
if (plan.length && !missingTripDetails().length && once("rt_complete"))
track("route_complete", { route_code: routeCode, route_type: routeType() });
}
function missingTripDetails(withContact = true) {
const m = [];
if (A[0] == null) m.push("מי נוסע");
if (!travelers || !travelers.adults) m.push("כמה נוסעים");
else if (A[0] === 1 && !travelers.children) m.push("כמה ילדים");
if (A[2] == null && !tripDates) m.push("חודש");
if (tripScope === null) m.push("מה להכין");
if (budgetPick === null) m.push("תקציב");
if (!withContact) return m;
if (!leadName) m.push("שם");
if (!validPhone(leadPhone)) m.push("טלפון");
return m;
}
function renderTripDetails(onChange) {
const box = $("rc-details");
if (!box) return;
if (!missingTripDetails().length && !box.dataset.open) return void (box.innerHTML = "");
box.dataset.open = "1";
const t = travelers || { adults: 2, children: 0 };
const chips = (name, opts, cur) =>
`<div class="opts">${opts.map((o, i) => `<button type="button" class="chip" data-d="${name}" data-v="${i}" aria-pressed="${cur === i}">${esc(o)}</button>`).join("")}</div>`;
const showParty = A[0] == null || !travelers || !travelers.adults || (A[0] === 1 && !travelers.children);
const showMonth = A[2] == null && !tripDates;
const showScope = tripScope === null;
const showBudget = budgetPick === null;
const onlyContact = !showParty && !showMonth && !showScope && !showBudget;
box.innerHTML = `<div class="rc-d"><p class="rc-d-title">${onlyContact ? "לאן לשלוח לכם את ההצעה?" : "עוד כמה פרטים כדי שנכין לכם הצעה מדויקת"}</p>
${showParty ? `<p class="rc-d-q">מי נוסע?</p>${chips("party", Q[0].o, A[0])}
<div class="rc-d-row"><label>מבוגרים (מגיל 12) <input type="number" min="1" max="40" id="rc-ad" value="${t.adults || 2}" inputmode="numeric"></label>
<label>ילדים (עד גיל 12) <input type="number" min="0" max="30" id="rc-ch" value="${t.children || 0}" inputmode="numeric"></label>
<label>כמה חדרים? <input type="number" min="1" max="40" id="rc-rooms" value="${t.rooms || ""}" placeholder="לא חובה" inputmode="numeric"></label></div>` : ""}
${showMonth ? `<label class="rc-d-q">באיזה חודש יוצאים? <select id="rc-month"><option value="">בחרו חודש</option>${MONTHS.map((m, i) => `<option value="${i}" ${A[2] === i ? "selected" : ""}>${m}</option>`).join("")}</select></label>` : ""}
${showScope ? `<p class="rc-d-q">מה להכין לכם?</p>${chips("scope", SCOPES, tripScope)}` : ""}
${showBudget ? `<p class="rc-d-q">תקציב משוער לאדם, כולל טיסות</p>${chips("budget", BUDGETS.map((b) => b[0]), budgetPick)}` : ""}
<div class="rc-d-row rc-contact"><label>שם <input type="text" id="rc-name" value="${esc(leadName)}" autocomplete="name" maxlength="60"></label>
<label>טלפון <input type="tel" id="rc-phone" value="${esc(leadPhone)}" autocomplete="tel" inputmode="tel" maxlength="20" placeholder="050-0000000"></label></div>
<label class="rc-d-q trip-notes">משהו חשוב שנדע? <span>חג, סדר יעדים, טיסות, גילאי הילדים (לא חובה)</span><textarea id="rc-notes" rows="3" maxlength="600">${esc(tripNotes)}</textarea></label>
<p class="rc-d-err" role="alert"></p></div>`;
const sync = () => {
if ($("rc-ad")) {
const rooms = +$("rc-rooms").value;
travelers = { adults: Math.max(1, +$("rc-ad").value || 1), children: Math.max(0, +$("rc-ch").value || 0), rooms: rooms >= 1 ? rooms : null };
}
tripNotes = ($("rc-notes").value || "").trim();
leadName = $("rc-name").value.trim();
leadPhone = $("rc-phone").value.trim();
if ($("rc-month")) {
const mv = $("rc-month").value;
A[2] = mv === "" ? null : +mv;
}
box.querySelector(".rc-d-err").textContent = "";
onChange();
saveState();
checkComplete();
};
box.addEventListener("click", (e) => {
const b = e.target.closest("[data-d]");
if (!b) return;
if (b.dataset.d === "party") A[0] = +b.dataset.v;
else if (b.dataset.d === "budget") setBudget(+b.dataset.v);
else tripScope = +b.dataset.v;
box.querySelectorAll(`[data-d="${b.dataset.d}"]`).forEach((x) => x.setAttribute("aria-pressed", x === b));
sync();
});
box.addEventListener("input", sync);
if (travelers) sync();
}
async function submitLead(total, showMissing) {
if (leadSending) return;
const missing = missingTripDetails();
if (missing.length) return showMissing(missing);
const btn = $("rc-send");
const note = btn.nextElementSibling;
leadSending = true;
btn.disabled = true;
btn.textContent = "שולחים...";
try {
const data = {
name: leadName,
phone: leadPhone.replace(/[\s-]/g, ""),
page: location.pathname,
message: message(total),
};
if (!(await rtLead.send(`מסלול חדש לתאילנד: ${leadName}`, data))) throw new Error("send failed");
leadSending = false;
btn.textContent = "המסלול נשלח ✓";
note.textContent = `תודה ${leadName}! הצוות של RAZ TOURS יחזור אליכם בהקדם עם טיסות, מלונות ומחיר.`;
track("route_sent", { route_code: routeCode, route_type: routeType(), page_path: location.pathname, method: "form" });
track("generate_lead", { method: "form", lead_type: "route" });
} catch (e) {
leadSending = false;
btn.disabled = false;
btn.textContent = "שלחו לנו את המסלול";
note.textContent = "משהו השתבש בשליחה. אפשר לשלוח בוואטסאפ למטה או להתקשר 050-519-2599";
}
}
;
function areaCards(id) {
const guide = AREAS[id];
if (!guide) return "";
const place = ((D.dest.find((d) => d.id === id) || {}).name || "").split(" · ")[0];
return `<p class="areas-intro">${esc(guide.intro)}</p><div class="area-grid">${guide.areas
.map(
(a) => `<article class="area-card">${areaPhoto(a, place)}<h3>${esc(a.n)}</h3><p>${esc(a.d)}</p>
<p class="area-for"><b>מתאים ל:</b> ${esc(a.f)}</p>${a.c ? `<p class="area-note">${esc(a.c)}</p>` : ""}</article>`,
)
.join("")}</div>`;
}
$("area-list").innerHTML = D.dest
.filter((d) => AREAS[d.id])
.map(
(d) =>
`<details data-destination="${d.id}"><summary>${esc(d.name)}</summary>${areaCards(d.id)}</details>`,
)
.join("");
destinationFilter("area-filter", "area-list");
;
{
const ids = D.dest.filter((d) => GUIDES[d.id]);
if (ids.length)
$("guide-links").innerHTML =
`<div class="guide-link-row">` +
ids
.map(
(d) =>
`<a class="guide-link" href="${guideUrl(d.id)}">${destinationImage(d.id, "", "(max-width: 760px) calc(50vw - 24px), 220px")}<span>${esc(d.name)}</span></a>`,
)
.join("") +
`</div>`;
}
;
$("credits").innerHTML =
Object.entries(D.credits)
.map(
([id, c]) =>
`<div>${esc(c.caption)} · <a href="${esc(c.page)}" target="_blank" rel="noopener">${esc(c.artist)}</a> · <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a></div>`,
)
.join("") + `<div>קו הונג, קראבי (תמונה ראשית) · Tom Lorber · Unsplash</div>`;
document.body.style.setProperty("--trip-backdrop", `url("${new URL(img("kol"), location.href)}")`);
const mapFrame = document.querySelector("#thailand-map-frame");
mapFrame.addEventListener("load", () => {
const doc = mapFrame.contentDocument;
if (!doc?.body) return;
const resize = () => {
mapFrame.style.height = doc.body.offsetHeight + 2 + "px";
};
new ResizeObserver(resize).observe(doc.body);
doc.addEventListener("click", (event) => {
const button = event.target.closest("[data-view-destination]");
if (button) openSheet(button.dataset.viewDestination);
});
resize();
});
renderQ();
renderPlan();
if (location.hash === "#quiz" || step > 0 || A[0] != null) {
$("qbox").hidden = false;
$("start-quiz").setAttribute("aria-expanded", "true");
}
renderFilters();
renderCards();
if (matchMedia("(max-width: 760px)").matches)
document.querySelectorAll("#kosher .guide-library > details[open]").forEach((d, i) => {
if (i > 0) d.open = false;
});
;
{
const links = [...document.querySelectorAll(".guide-nav a")];
const panels = links.map((link) => document.querySelector(link.hash));
// מסתירים את כל הנושאים לפני שמסמנים אותם, כדי שתמונת השער תיטען רק לנושא שנפתח
panels.forEach((panel) => { panel.hidden = true; panel.classList.add("guide-panel"); });
function showSection() {
const target = document.getElementById(location.hash.slice(1));
// בכניסה לעמוד בלי נושא נבחר מציגים את בניית המסלול (השאלון), כדי שלא יישאר ריק מתחת לתפריט
const chosen = panels.find((panel) => panel.contains(target));
const selected = chosen || document.getElementById("quiz");
// קודם מסתירים את כל הנושאים הסגורים, ורק אחר כך מודדים את התפריט.
// מדידה לפני ההסתרה גורמת לדפדפן להוריד את תמונות השער של כל הנושאים.
panels.forEach((panel, index) => {
panel.hidden = panel !== selected;
if (panel === selected) links[index].setAttribute("aria-current", "location");
else links[index].removeAttribute("aria-current");
});
const current = links[panels.indexOf(selected)];
if (chosen && current && current.parentElement.scrollWidth > current.parentElement.clientWidth)
current.scrollIntoView({ inline: "center", block: "nearest" });
if (chosen) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
}
const nav = links[0].parentElement;
const markEnd = () => nav.classList.toggle("at-end", Math.abs(nav.scrollLeft) + nav.clientWidth >= nav.scrollWidth - 12);
nav.addEventListener("scroll", markEnd, { passive: true });
addEventListener("resize", markEnd);
markEnd();
addEventListener("hashchange", showSection);
document.addEventListener("click", (e) => {
const a = e.target.closest('a[href^="#"]');
if (a && a.hash.length > 1 && a.hash === location.hash) showSection();
});
showSection();
}
;
{
// הלוגו יושב על השמיים שבתמונה הראשית (hero-krabi.jpg, 1920×1280).
// הנקודה נמדדת בפיקסלים של התמונה, ומחושבת לפי מיקום הרקע בפועל.
const hero = document.querySelector(".hero");
const top = hero.querySelector(".top");
const IMG_W = 1920;
const IMG_H = 1280;
const positionLogo = () => {
const mobile = hero.clientWidth <= 760;
const spot = mobile ? { x: 690, y: 330 } : { x: 390, y: 330 };
const imageWidth = Math.max(hero.clientWidth, (hero.clientHeight * IMG_W) / IMG_H);
const scale = imageWidth / IMG_W;
const posX = parseFloat(getComputedStyle(hero).backgroundPositionX) / 100 || 0;
const imageLeft = (hero.clientWidth - imageWidth) * posX;
const imageTop = (hero.clientHeight - IMG_H * scale) / 2;
const heroBox = hero.getBoundingClientRect();
const topBox = top.getBoundingClientRect();
top.style.setProperty("--logo-x", imageLeft + spot.x * scale + heroBox.left - topBox.left + "px");
top.style.setProperty("--logo-y", imageTop + spot.y * scale + heroBox.top - topBox.top + "px");
top.style.setProperty("--logo-width", Math.min(320, 500 * scale) + "px");
// בטלפון עם מסך נמוך אין מספיק שמיים מעל הכותרת: שומרים ללוגו מקום בין כפתור הטלפון לכותרת, כדי שלא יעלה על הטקסט.
const brand = top.querySelector(".hero-brand");
const after = top.nextElementSibling;
if (mobile && brand && after) {
const h = brand.getBoundingClientRect().height;
const call = top.querySelector("a[href^='tel:']");
const floor = (call ? call.getBoundingClientRect().bottom : topBox.top) - topBox.top + 8;
const gap = after.getBoundingClientRect().top - topBox.top - 10 - floor;
if (h && gap < h) top.style.marginBottom = Math.ceil((parseFloat(top.style.marginBottom) || 0) + h - gap) + "px";
const limit = after.getBoundingClientRect().top - topBox.top - 10;
const y = parseFloat(top.style.getPropertyValue("--logo-y"));
const clamped = Math.max(floor + h * 0.56, Math.min(y, limit - h * 0.44));
top.style.setProperty("--logo-y", clamped + "px");
} else if (!mobile) top.style.marginBottom = "";
// הלוגו נשאר כולו בתוך המסך גם בטאבלט, שבו נקודת השמיים בתמונה נופלת קרוב לקצה.
if (brand) {
const half = brand.getBoundingClientRect().width / 2 + 16;
const x = parseFloat(top.style.getPropertyValue("--logo-x"));
const minX = heroBox.left - topBox.left + half, maxX = heroBox.right - topBox.left - half;
if (maxX > minX) top.style.setProperty("--logo-x", Math.max(minX, Math.min(x, maxX)) + "px");
}
};
new ResizeObserver(positionLogo).observe(hero);
positionLogo();
}
;
{
const targets = document.querySelectorAll(
".sec-head, .route-choices, .guide-library > h2, .guide-library > p, .expert-tips article, .foot > div",
);
if (matchMedia("(prefers-reduced-motion: no-preference)").matches && "IntersectionObserver" in window) {
const io = new IntersectionObserver(
(entries) =>
entries.forEach((entry) => {
if (entry.isIntersecting) {
entry.target.classList.add("in-view");
io.unobserve(entry.target);
}
}),
{ rootMargin: "0px 0px -8% 0px" },
);
targets.forEach((el) => {
el.classList.add("reveal");
io.observe(el);
});
}
}
{
const hero = document.querySelector(".hero");
if (hero && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
let ticking = false;
addEventListener(
"scroll",
() => {
if (ticking) return;
ticking = true;
requestAnimationFrame(() => {
const y = scrollY;
if (y < hero.offsetHeight) hero.style.setProperty("--py", `${Math.round(y * 0.3)}px`);
ticking = false;
});
},
{ passive: true },
);
}
}
