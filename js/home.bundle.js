/* data/destinations.js */
/* יעדים, אזורים, מעברים, מלונות וקרדיטים לתמונות
 * קובץ נתונים בלבד, אפשר לערוך בלי לגעת בקוד. */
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
        "שוק סוף השבוע צ׳אטוצ׳אק",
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
/* data/images.js */
/* תמונה ראשית לכל יעד (לפי קוד היעד)
 * קובץ נתונים בלבד, אפשר לערוך בלי לגעת בקוד. */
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
/* data/activities.js */
/* אטרקציות בתשלום לפי יעד: [שם, תיאור, קישור למקור, קובץ תמונה בוויקישיתוף]
 * קובץ נתונים בלבד, אפשר לערוך בלי לגעת בקוד. */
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
/* data/areas.js */
/* מדריך אזורים: איפה כדאי לישון בכל יעד ולמי זה מתאים.
 * קובץ נתונים בלבד, אפשר לערוך בלי לגעת בקוד.
 * לכל אזור: n = שם, d = מה יש שם, f = למי מתאים, c = מה לקחת בחשבון (רשות).
 * פרט שעוד לא אומת מסמנים [לבדיקה]. */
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
/* data/guides.js */
/* מדריכי יעד מלאים, עמוד נפרד לכל יעד (למשל /phuket/). העמודים נבנים ב־tools/build-pages.js.
 * קובץ נתונים בלבד. אזורים, מלונות ואטרקציות בתשלום נלקחים אוטומטית מהקבצים האחרים בתיקייה.
 * פרט שעוד לא אומת מסמנים [לבדיקה]. */
const GUIDES = {
  bkk: {
    tagline: "מקדשים מוזהבים, אוכל רחוב, קניונים ענקיים ונהר שלא נח לרגע",
    intro: [
      "בנגקוק היא נקודת הכניסה לרוב הטיולים בתאילנד, וגם עיר ששווה לתת לה זמן אמיתי. ביום אחד אפשר לעבור ממקדש בן מאות שנים לשוק צף, ומשם לקניון עם אקווריום ולבר על גג עם נוף לכל העיר.",
      "הסוד הוא לבחור אזור לינה נכון ולתכנן לפי שכונות, כדי לבלות פחות זמן בפקקים. כאן תמצאו את כל מה שצריך כדי לעשות את זה נכון.",
    ],
    facts: [
      ["כמה ימים", "3–4 ימים לביקור ראשון, 2 ימים כעצירה בדרך לאיים"],
      ["עונה מומלצת", "נובמבר עד פברואר: יבש ונעים יחסית"],
      ["חם במיוחד", "מרץ עד מאי"],
      ["עונת גשמים", "אמצע מאי עד אמצע אוקטובר, בדרך כלל ממטרים קצרים אחר הצהריים"],
      ["שדות תעופה", "סוברנבומי (BKK) לטיסות מישראל, דון מואנג (DMK) לרוב חברות הלואו־קוסט"],
    ],
    when: [
      "נובמבר עד פברואר: התקופה הנוחה ביותר לטיולים בעיר. זו גם העונה העמוסה, ומלונות טובים מתמלאים מוקדם.",
      "מרץ עד מאי: חם מאוד. מתכננים את הבוקר בחוץ ואת הצהריים בקניונים, במוזיאונים ובבריכה. באמצע אפריל חוגגים את סונגקראן, ראש השנה התאילנדי, עם מלחמות מים ברחובות.",
      "אמצע מאי עד אמצע אוקטובר: עונת הגשמים. ברוב הימים יורד גשם חזק וקצר ואז מתבהר. המחירים נמוכים יותר, ואפשר לטייל בהחלט.",
    ],
    getting: [
      ["מישראל", "יש טיסות ישירות של אל על ושל ארקיע לנמל התעופה סוברנבומי, ואפשר גם לטוס עם עצירה אחת."],
      [
        "מנמל התעופה סוברנבומי",
        "רכבת Airport Rail Link לתחנת פאיה טאי, ומשם החלפה ל־BTS. עם מזוודות וילדים נוח יותר בהסעה מסודרת או במונית מהדלפק הרשמי.",
      ],
      [
        "רכבת עילית (BTS) ותחתית (MRT)",
        "הדרך המהירה ביותר לעקוף פקקים. רוב האזורים המומלצים ללינה צמודים לתחנות.",
      ],
      [
        "סירות על הנהר",
        "סירת Chao Phraya Express מגיעה לארמון, לוואט פו ולוואט ארון. זו גם דרך זולה ויפה לראות את העיר.",
      ],
      ["מוניות ואפליקציות", "Grab ו־Bolt נוחות ובטוחות, עם מחיר ידוע מראש. במונית רגילה מבקשים להפעיל מונה."],
      ["טוק טוק", "חוויה לנסיעה קצרה. סוגרים מחיר מראש."],
    ],
    mustSee: [
      [
        "הארמון המלכותי ומקדש הבודהה מאמרלד",
        "המתחם המרשים ביותר בעיר. מגיעים בבוקר, עם כתפיים וברכיים מכוסות.",
      ],
      ["ואט פו", "פסל הבודהה השוכב הענק, ובית ספר ותיק לעיסוי תאילנדי. במרחק הליכה מהארמון."],
      ["ואט ארון", "מקדש השחר על גדת הנהר. חוצים במעבורת קצרה מוואט פו. יפה במיוחד לקראת שקיעה."],
      ["שוק צ׳טוצ׳ק", "אחד משווקי סוף השבוע הגדולים בעולם, עם אלפי דוכנים. פתוח בעיקר בשבת וראשון."],
      ["קאו סאן רואד", "רחוב התרמילאים המפורסם, עם אוכל רחוב, ברים וחיי לילה."],
      ["אייקונסיאם ואסיאטיק", "קניון ענק על הנהר ושוק ערב עם גלגל ענק. מגיעים בסירה."],
      [
        "שוק פראטונם ופלטינום",
        "מרכז קניות הבגדים הזולים של בנגקוק, עם מאות חנויות בקניון פלטינום וברחובות סביבו.",
      ],
      ["שוק הלילה ג׳ודפיירס", "שוק לילה פופולרי עם דוכני אוכל, בגדים וברים, ליד תחנת רכבת תחתית."],
      ["קניוני סיאם", "סיאם פרגון, MBK והקניונים שמסביב: מתחם הקניות המרכזי של העיר."],
      ["טרמינל 21", "קניון שכל קומה בו מעוצבת כעיר אחרת בעולם, עם מתחם אוכל זול."],
      ["צ׳יינה טאון (יאוורט)", "רחוב האוכל של בנגקוק. בערב הוא מתמלא בדוכנים."],
      ["קרב מואי תאי", "ערב קרבות אגרוף תאילנדי באחד האצטדיונים בעיר."],
    ],
    families: [
      ["ספארי וורלד", "ספארי בנסיעה ופארק חיות עם מופעים. יום שלם."],
      ["SEA LIFE Bangkok", "אקווריום עם מנהרה תת־ימית בתוך קניון סיאם פרגון."],
      ["דרים וורלד", "פארק שעשועים מצפון לעיר."],
      ["פארק לומפיני", "ריאה ירוקה באמצע העיר, עם לטאות מים ענקיות שמסתובבות בחופשיות."],
    ],
    couples: [
      ["בר על גג", "תצפית לילית מעל העיר מאחד מברי הגגות המפורסמים של בנגקוק."],
      ["שיט ארוחת ערב בנהר", "ארוחה ומופע תוך כדי שיט מול המקדשים המוארים."],
      ["עיסוי תאילנדי", "בבית הספר של ואט פו או בספא באזור המלון."],
      ["בית ג׳ים תומפסון", "בית עץ תאילנדי מסורתי עם גן ואוסף אמנות."],
      ["מהאנאקון סקיווק", "מרפסת תצפית עם רצפת זכוכית בראש אחד המגדלים הגבוהים בעיר."],
    ],
    dayTrips: [
      ["איותאיה", "הבירה העתיקה של סיאם, עם חורבות מקדשים מרשימות. כשעה וחצי נסיעה."],
      ["השוק הצף דאמנון סדואק ושוק הרכבת מאקלונג", "שני שווקים מפורסמים שאפשר לשלב באותו בוקר."],
      ["קנצ׳נבורי", "הגשר על נהר הקוואי, נסיעה ברכבת על מסילת המוות ומפלי אראוואן. יום ארוך, או לילה אחד."],
    ],
    food: [
      "אוכל רחוב הוא חלק מהחוויה. בוחרים דוכנים עמוסים, עם תחלופה גבוהה ואוכל שמבושל מולכם.",
      "מנות שחובה לטעום: פאד תאי, טום יאם, אורז עם מנגו, ומיץ פירות טרי מהדוכן.",
      "מתחמי האוכל בקניונים נקיים, ממוזגים וזולים יחסית. פתרון מצוין למשפחות.",
      "מסעדות מומלצות במדריך מישלן (לא כשרות), באזור העיר העתיקה: Jay Fai, דוכן אוכל רחוב עם כוכב מישלן, מפורסם בחביתת הסרטנים. יש תור ארוך, ומגיעים מוקדם; Krua Apsorn בדוסיט, מסעדה משפחתית לאוכל תאילנדי קלאסי (Bib Gourmand); Pad Thai Fai Ta Lu ליד קאו סאן, פאד תאי על אש (Bib Gourmand).",
    ],
    shop: ["שוק צ׳טוצ׳אק (Chatuchak) בסופי שבוע: אחד משווקי הסוף שבוע הגדולים בעולם, עם אלפי דוכנים של בגדים, מזכרות, עיצוב ואוכל.", "קניונים בסיאם: Siam Paragon ו־CentralWorld למותגים, ו־MBK לקניות זולות, אלקטרוניקה ומזכרות.", "ICONSIAM על גדת הנהר: קניון ענק עם שוק צף מקורה בקומת הקרקע."],
    kosher:
      "בבנגקוק יש שני בתי חב״ד. האחד בעיר העתיקה ליד קאו סאן, עם מסעדה בשרית ומסעדה חלבית. השני במרכז העיר באזור סוקומוויט (בית אלישבע), עם המסעדה הבשרית J Deli, בית הקפה החלבי J Café ומכולת. ברשימת הכשר במדריך יש את כל המקומות עם ניווט.",
    itinerary: [
      ["יום 1", "הארמון המלכותי, ואט פו, מעבורת לוואט ארון, ובערב צ׳יינה טאון."],
      ["יום 2", "שופינג באזור סיאם, SEA LIFE, ובערב אייקונסיאם או אסיאטיק."],
      ["יום 3", "טיול יום לאיותאיה, או שוק צף ושוק הרכבת."],
      ["יום 4", "בשבת או ראשון: שוק צ׳טוצ׳ק בבוקר, ובערב בר על גג או שיט ערב."],
    ],
    tips: [
      "לבוש במקדשים: כתפיים וברכיים מכוסות. בארמון המלכותי מקפידים במיוחד.",
      "אם מישהו ברחוב מספר לכם שהארמון ״סגור היום״ ומציע טוק טוק לאטרקציה אחרת, זו עקיצה מוכרת. ממשיכים לשער הרשמי.",
      "את הבוקר מנצלים לטיולים בחוץ, ואת הצהריים החמים לקניונים, לבריכה ולמנוחה.",
      "כדאי לקנות סים תאילנדי או eSIM כבר בנמל התעופה, בשביל מפות ואפליקציות הסעה.",
      "ימים ושעות פתיחה של אתרים ושווקים יכולים להשתנות. בודקים לפני שמגיעים.",
    ],
  },
  hkt: {
    tagline: "האי הגדול של תאילנד: חופים לכל סגנון, שקיעות, איים במרחק שיט וחיי לילה",
    intro: [
      "פוקט היא הבסיס הנוח ביותר לחופשת חוף בתאילנד: טיסות ישירות ומבחר עצום של מלונות. מכאן יוצאים לשייט במפרץ פאנג נגה ולאיי פי פי.",
      "האי גדול, וכל חוף בו מרגיש אחרת. בחירת האזור הנכון היא ההחלטה הכי חשובה בתכנון.",
    ],
    facts: [
      ["כמה ימים", "4–7 ימים"],
      ["עונה מומלצת", "נובמבר עד אפריל: ים רגוע ושמש"],
      ["עונת גשמים", "מאי עד אוקטובר: ים גלי, ושוחים רק ליד מציל"],
      ["שדה תעופה", "נמל התעופה של פוקט (HKT) בצפון האי"],
    ],
    when: [
      "נובמבר עד אפריל: עונת השיא. ים שקט, שמיים בהירים ומחירים גבוהים בחגים ובחופשות.",
      "מאי עד אוקטובר: עונת המונסון בצד האנדמן. יש ימים יפים, אבל הים גלי, חלק מהשיוטים מתבטלים, ובחופים מוצבים דגלים אדומים.",
    ],
    getting: [
      ["מישראל", "יש טיסות ישירות של אל על לפוקט, ואפשר גם לטוס עם עצירה אחת או דרך בנגקוק."],
      ["מנמל התעופה", "הסעה מסודרת או מונית מהדלפק הרשמי. לפאטונג ולקארון הנסיעה כשעה, תלוי בתנועה."],
      ["בתוך האי", "Grab ו־Bolt הן הדרך הנוחה. מוניות רגילות ביקרות יחסית, וכדאי לסגור מחיר מראש."],
      ["השכרת קטנוע", "לא מומלץ: כבישים הרריים ותאונות רבות. גם צריך רישיון מתאים, אחרת הביטוח לא מכסה."],
      [
        "סירות לאיים",
        "רוב השיוטים לפי פי ולמפרץ פאנג נגה יוצאים מנמל ראסאדה או מהנמלים במזרח האי, עם איסוף מהמלון.",
      ],
    ],
    mustSee: [
      ["פאטונג ובנגלה רואד", "החוף הסואן של פוקט ורחוב חיי הלילה המפורסם שלה."],
      ["איי פי פי", "שייט יום למפרץ מאיה ולחופים הסמוכים."],
      ["מפרץ פאנג נגה", "צוקי אבן גיר מתוך הים, האי של ג׳יימס בונד ושייט בקיאקים במערות."],
      ["הבודהה הגדול", "פסל לבן ענק על הר עם נוף לכל דרום האי. נכלל לרוב בסיור האי (סיטי טור), יחד עם ואט צ׳אלונג, תצפית קארון ושקיעה בקייפ פרומתפ."],
      ["אי הקורל (קו הה)", "שייט קצר לאי עם מים צלולים, שנורקל, אופנועי ים ופאראסייל."],
      ["העיר העתיקה של פוקט", "בתים צבעוניים, בתי קפה ושוק לילה ברחוב העתיק בימי ראשון."],
      ["קייפ פרומתפ", "נקודת השקיעה המפורסמת של פוקט."],
      ["ואט צ׳אלונג", "המקדש החשוב ביותר באי."],
      ["שוק הלילה של סוף השבוע", "שוק גדול בסופי שבוע עם אוכל רחוב, בגדים ומזכרות."],
      ["טרקטורונים (ATV)", "רכיבה בשבילי ג׳ונגל עם נוף לים."],
      ["פליינג הנומן", "פארק אומגות בין עצי הג׳ונגל."],
      ["מופע הקברט סיימון", "מופע הקברט המפורסם של פוקט, בפאטונג."],
      ["קניון ג׳אנגסילון", "הקניון הגדול של פאטונג, במרחק הליכה מהחוף."],
    ],
    families: [
      ["פארקי מים", "בפוקט יש כמה פארקי מים גדולים. מתאים לכל הגילאים."],
      ["קרנבל מג׳יק", "פארק אורות ומופעים בקמאלה, בערב. פתוח רק בחלק מימות השבוע."],
      ["מקלט פילים", "מומלץ לבחור מקום אתי שלא מציע רכיבה על פילים."],
      ["חופי קאטה וקארון", "חופים רחבים ונוחים לילדים בעונה היבשה."],
    ],
    couples: [
      ["שקיעה בקייפ פרומתפ או בבר על צוק", "פוקט מלאה בנקודות שקיעה מרהיבות."],
      ["ספא בריזורט", "בפוקט יש כמה מהספות הטובים בתאילנד."],
      ["ארוחה על החוף", "מסעדות על החול בסורין, בקמאלה ובקאטה."],
      ["שייט פרטי", "סירה פרטית לאיים בקצב שלכם."],
    ],
    dayTrips: [
      ["איי פי פי ומפרץ מאיה", "יום שלם בסירה מהירה."],
      ["מפרץ פאנג נגה", "שייט בין צוקים, קיאקים במערות וכפר דייגים על כלונסאות."],
      ["איי סימילן", "שמורת צלילה ושנורקל מהיפות בעולם. פתוחה בעונה היבשה בלבד, ויוצאים מקאו לאק."],
      ["איי ראצ׳ה", "שייט יום לאיים עם מים צלולים, שנורקל וחופים לבנים."],
    ],
    food: [
      "בפאטונג ובקארון יש מבחר עצום של מסעדות ושווקי ערב.",
      "בעיר העתיקה יש אוכל מקומי מיוחד, עם השפעות סיניות ומלאיות.",
      "מאכלי ים טריים: בוחרים מהדגים המוצגים ומשלמים לפי משקל.",
      "מסעדות מומלצות במדריך מישלן (Bib Gourmand, לא כשרות), כולן בעיר העתיקה: One Chun, אוכל דרום־תאילנדי במבנה מהמאה ה־19; Chuan Chim, מסעדת פירות ים ותיקה; Surf & Turf by Soul Kitchen, ביסטרו עם פסטות ביתיות.",
    ],
    shop: ["בעיר העתיקה של פוקט נפתח בימי ראשון בערב רחוב הולכי הרגל (Lard Yai), עם דוכני אוכל ומלאכת יד.", "שוק הסוף שבוע של פוקט (Naka) בשבת ובראשון: בגדים, מזכרות ואוכל רחוב.", "בפאטונג: קניון Jungceylon. ליד העיר: Central Phuket, הקניון הגדול באי."],
    kosher:
      "בפוקט יש בית חב״ד עם מסעדה בשרית ובית קפה חלבי, ועוד כמה מסעדות כשרות. ברשימת הכשר במדריך יש את כל המקומות עם ניווט.",
    itinerary: [
      ["יום 1", "הגעה, מנוחה וחוף ליד המלון. בערב טיילת החוף."],
      ["יום 2", "שייט לאיי פי פי."],
      ["יום 3", "הבודהה הגדול, ואט צ׳אלונג ושקיעה בקייפ פרומתפ."],
      ["יום 4", "שייט במפרץ פאנג נגה."],
      ["יום 5", "העיר העתיקה בבוקר וחוף אחר הצהריים."],
    ],
    tips: [
      "בעונת הגשמים שוחים רק באזור שיש בו מציל, ולא כשמונף דגל אדום. זרמים חזקים מסוכנים גם לשחיינים טובים.",
      "השייטים מתמלאים בעונה. כדאי להזמין יום או יומיים מראש.",
      "בשייט לוקחים קרם הגנה, כובע, כדור נגד בחילה ושקית אטומה לטלפון.",
    ],
  },
  sam: {
    tagline: "אי טרופי עם חופים רכים, ריזורטים מפנקים ושייטים לשמורה הימית",
    intro: [
      "קוסמוי משלב חופשת חוף מפנקת עם אי שיש בו הכול: מסעדות טובות, שווקים, מקדשים ושייטים. הוא מתאים מאוד למשפחות ולזוגות.",
      "העונה בקוסמוי שונה מזו של פוקט, ולכן הוא חלופה מצוינת בחודשים שבהם צד האנדמן גשום.",
    ],
    facts: [
      ["כמה ימים", "4–7 ימים"],
      ["עונה מומלצת", "ינואר עד אפריל (גם מאי עד אוגוסט טוב)"],
      ["עונת גשמים", "אוקטובר עד דצמבר"],
      ["שדה תעופה", "נמל התעופה של קוסמוי (USM), עם טיסות מבנגקוק"],
    ],
    when: [
      "ינואר עד אפריל: העונה היבשה, ופברואר עד אפריל לרוב הנוחים ביותר.",
      "מאי עד אוגוסט: מזג אוויר טוב ברוב הזמן, עם ממטרים קצרים. יולי ואוגוסט הם חלופה טובה כשבפוקט גשום.",
      "אוקטובר עד דצמבר: העונה הגשומה בצד המפרץ, עם ימים של גשם כבד.",
    ],
    getting: [["מישראל", "אין טיסה ישירה לקוסמוי. טסים לבנגקוק (יש טיסות ישירות) וממשיכים בטיסת פנים קצרה לאי."], 
      ["טיסה", "טיסה ישירה מבנגקוק לנמל התעופה הקטן של האי. נוח ומהיר, אבל יקר יחסית."],
      ["חלופה זולה", "טיסה לסוראט תאני ומשם הסעה ומעבורת. לוקח יותר זמן."],
      ["בתוך האי", "מוניות, Grab וטנדרים משותפים. הכביש הראשי מקיף את כל האי."],
      ["לאיים השכנים", "מעבורות וסירות מהירות לקופנגן ולקו טאו."],
    ],
    mustSee: [
      [
        "אי החזירים (קו מדסום)",
        "שייט לאי קטן עם חוף לבן וחזירים שמסתובבים על החוף, בדרך כלל יחד עם שנורקל באיים הסמוכים.",
      ],
      ["טיול אופנועי ים לאיים", "יציאה מודרכת באופנועי ים לאיים הקטנים מדרום לקוסמוי."],
      ["הבודהה הגדול ומקדש פלאי לאם", "שני מקדשים מרשימים בצפון־מזרח האי, קרובים זה לזה. נכללים לרוב בסיור האי, יחד עם סלעי הין טה והין יאי ומפלי נא מואנג."],
      ["כפר הדייגים בבופוט", "רחוב עתיק עם מסעדות, ושוק רחוב בערבי שישי."],
      ["חוף צ׳אוונג", "החוף המרכזי והתוסס של האי, עם מסעדות, קניות וחיי לילה."],
      ["מפלי נא מואנג", "מפל בפנים האי, עם בריכה לרחצה."],
      ["סלעי הין טה והין יאי", "תצורות סלע מפורסמות בלמאי."],
      ["הגן הסודי של בודהה", "גן פסלים בהרים, עם נוף."],
      ["ספארי ג׳יפים בג׳ונגל", "סיור בג׳יפ להרים, מפלים ותצפיות בפנים האי."],
    ],
    families: [
      ["שמורת אנג טונג", "שייט יום לארכיפלג של 42 איים, עם קיאקים, שנורקל ותצפית."],
      ["חוף צ׳אוונג וחוף למאי", "חופים רחבים עם הכול בהישג יד."],
      ["מקלט פילים", "מומלץ לבחור מקום אתי."],
    ],
    couples: [
      ["ריזורט עם וילה ובריכה פרטית", "קוסמוי מצטיין בריזורטים זוגיים."],
      ["שקיעה בליפה נוי", "החוף המערבי השקט."],
      ["ארוחת ערב בבופוט", "מסעדות על המים באווירה רומנטית."],
    ],
    dayTrips: [
      ["שמורת אנג טונג", "יום שלם בסירה."],
      ["קו טאו וקו ננג יואן", "שנורקל ותצפית מפורסמת."],
      ["קופנגן", "חופים שקטים בצפון האי, או ביקור בשוק בתונג סאלה."],
    ],
    food: [
      "בצ׳אוונג ובבופוט יש מסעדות מכל הסוגים.",
      "שווקי הערב בלמאי, בצ׳אוונג ובבופוט מציעים אוכל רחוב טרי.",
      "מסעדות מומלצות במדריך מישלן (לא כשרות): Ko Seng במאה נאם, מסעדת דגים ופירות ים שפועלת יותר מ־50 שנה; Jun Hom במאה נאם, אוכל מקומי פשוט (Bib Gourmand); Kapi Sator בצ׳אוונג, מטבח דרום־תאילנדי.",
    ],
    shop: ["בכפר הדייגים בבופוט (Fisherman's Village) נפתח בכל יום שישי בערב רחוב הולכי רגל עם דוכני אוכל ומזכרות.", "Central Samui בצ׳אוונג הוא הקניון הגדול באי, ולאורך רחוב צ׳אוונג יש חנויות בגדים ומזכרות."],
    kosher:
      "בקוסמוי יש מבחר כשר גדול במיוחד: בית חב״ד, מסעדות בשריות וחלביות ומאפיות. ברשימת הכשר במדריך יש את כל המקומות עם ניווט.",
    itinerary: [
      ["יום 1", "הגעה ומנוחה בחוף."],
      ["יום 2", "הבודהה הגדול, פלאי לאם ובערב כפר הדייגים."],
      ["יום 3", "שייט לשמורת אנג טונג."],
      ["יום 4", "סלעי הין טה והין יאי ומפלי נא מואנג."],
      ["יום 5", "שייט לקו טאו וקו ננג יואן."],
    ],
    tips: [
      "בחודשים אוקטובר עד דצמבר כדאי לשקול את צד האנדמן במקום.",
      "הטיסה לקוסמוי יקרה. לפעמים משתלם לשלב אותה בכרטיס אחד עם הטיסה לבנגקוק.",
      "המעבורות בין האיים תלויות במזג האוויר. משאירים זמן ביום החזרה לטיסה.",
    ],
  },
  kbi: {
    tagline: "צוקי אבן גיר, חופים שמגיעים אליהם בסירה ואיים קטנים במרחק דקות",
    intro: [
      "קראבי היא אחד הנופים המרשימים בתאילנד: צוקים ענקיים מעל מים טורקיזיים, וחופים כמו ריילי שמגיעים אליהם רק בסירה.",
      "היא רגועה יותר מפוקט ומתאימה למי שאוהב טבע, שייטים ונופים.",
    ],
    facts: [
      ["כמה ימים", "4–6 ימים"],
      ["עונה מומלצת", "נובמבר עד אפריל"],
      ["עונת גשמים", "מאי עד אוקטובר"],
      ["שדה תעופה", "נמל התעופה של קראבי (KBV)"],
    ],
    when: [
      "נובמבר עד אפריל: ים רגוע ושייטים לאיים כל יום.",
      "מאי עד אוקטובר: מונסון. חלק מהשייטים מתבטלים, אבל הטבע ירוק ויפה.",
    ],
    getting: [
      ["מישראל", "טיסה עם עצירה אחת ישירות לנמל התעופה של קראבי: דרך דובאי עם flydubai, או דרך אבו דאבי עם Etihad. אפשר גם לטוס לבנגקוק או לפוקט ולהמשיך משם."],
      ["מבנגקוק ומפוקט", "טיסת פנים ישירה מבנגקוק, או נסיעה של כשעתיים וחצי מפוקט."],
      ["בתוך האזור", "טנדרים משותפים ומוניות בין או נאנג, קראבי טאון ונמל התעופה."],
      ["סירות זנב ארוך", "הסירות לריילי ולאיים יוצאות מחוף או נאנג ומנמל נופארט תארה."],
    ],
    mustSee: [
      ["ריילי וחוף פרה נאנג", "חופים מוקפים צוקים ומערה עם נוף מרהיב."],
      ["שייט ארבעת האיים", "קו פודה, טאפ, צ׳יקן ומערת פרה נאנג ביום אחד."],
      ["או נאנג", "מרכז התיירות של קראבי, עם טיילת, מסעדות ויציאה לסירות לאיים."],
      ["מקדש מערת הנמר", "טיפוס של יותר מ־1,200 מדרגות לתצפית מעל כל האזור. נכלל לרוב בטיול הג׳ונגל, יחד עם בריכת האמרלד והמעיינות החמים."],
      ["בריכת האמרלד והמעיינות החמים", "טיול הג׳ונגל של קראבי: רחצה בבריכת האמרלד ובמפל המעיינות החמים. חברות רבות מוכרות אותו יחד עם מקדש מערת הנמר באותו יום."],
      ["שייט שבעת האיים בשקיעה", "שייט אחר הצהריים עם שקיעה ושחייה בלילה עם פלנקטון זוהר."],
      ["שוק הלילה בעיר קראבי", "שוק רחוב בסופי שבוע עם אוכל מקומי והופעות."],
      ["מקלט פילים", "ביקור במקלט פילים, האכלה ורחצה."],
      ["טרקטורונים (ATV)", "רכיבה בשבילי ג׳ונגל ומטעים."],
    ],
    families: [
      ["שייט ארבעת האיים", "שנורקל ומים רדודים."],
      ["קיאקים במנגרובים", "שייט רגוע בין עצים וצוקים."],
      ["חוף נופארט תארה", "חוף רחב ושקט."],
    ],
    couples: [
      ["לינה בריילי", "שקיעה על החוף בלי הסירות של היום."],
      ["איי הונג", "לגונה סגורה בין צוקים."],
      ["ספא בריזורט בקלונג מואנג", "שקט ונוף לאיים."],
    ],
    dayTrips: [
      ["איי פי פי", "שייט יום."],
      ["איי הונג", "לגונה ושנורקל."],
      ["קו לנטה", "יום או המשך המסלול."],
    ],
    food: ["בטיילת או נאנג יש מסעדות לכל טעם.", "שוק הלילה של קראבי טאון, בסופי שבוע, הוא חוויה מקומית.",
      "מסעדות מומלצות (לא כשרות): Ton Ma Yom, מסעדה תאילנדית משפחתית בסמטה צדדית באו נאנג. קטנה ומבוקשת, ולכן כדאי להזמין מקום מראש.",
      "Lae Lay Grill: מסעדת דגים ופירות ים על הגבעה מעל או נאנג, עם נוף לשקיעה.",
      "Boat Noodle Ao Nang: מרקי אטריות ואוכל תאילנדי פשוט, למי שמחפש ארוחה מהירה ומקומית."],
    shop: ["שוק הלילה של העיר קראבי (Walking Street, ברחוב מהאראט סוי 8) פתוח בימי שישי, שבת וראשון מ־17:00 בערך: אוכל רחוב, מלאכת יד והופעות.", "בעיר קראבי יש גם שוק ערב ליד הנהר בשאר ימות השבוע, ובאאו נאנג יש שוק לילה קטן שפתוח כל ערב."],
    kosher: "באו נאנג יש מסעדה בשרית כשרה, שניצל חלה · הבית הכשר בקראבי, ועוד מקום חלבי. ברשימת הכשר במדריך יש את המקומות המעודכנים עם ניווט.",
    itinerary: [
      ["יום 1", "הגעה לאו נאנג, טיילת ושקיעה."],
      ["יום 2", "שייט ארבעת האיים."],
      ["יום 3", "ריילי ופרה נאנג."],
      ["יום 4", "טיול הג׳ונגל: בריכת האמרלד, מפל המעיינות החמים ומקדש מערת הנמר."],
    ],
    tips: [
      "לסירה לריילי לוקחים מעט ציוד. יורדים מהסירה במים.",
      "לטיפוס במקדש מערת הנמר יוצאים מוקדם, לפני החום, עם הרבה מים.",
    ],
  },
  pha: {
    tagline: "הרבה יותר ממסיבת הירח המלא: חופים שקטים, ג׳ונגל ושקיעות",
    intro: [
      "קופנגן מפורסם בזכות מסיבת הירח המלא (הפול מון), אבל רוב האי שקט, ירוק ומלא בחופים יפים.",
      "הוא מתאים לצעירים שבאים לחגוג, וגם לזוגות ולמשפחות שמחפשים אי פשוט ורגוע.",
    ],
    facts: [
      ["כמה ימים", "4–7 ימים"],
      ["עונה מומלצת", "ינואר עד אפריל (גם מאי עד אוגוסט טוב)"],
      ["עונת גשמים", "אוקטובר עד דצמבר"],
      ["איך מגיעים", "אין שדה תעופה. מגיעים במעבורת מקוסמוי או מסוראט תאני"],
    ],
    when: [
      "ינואר עד אפריל: העונה היבשה, ופברואר עד אפריל לרוב הנוחים ביותר.",
      "מאי עד אוגוסט: מזג אוויר טוב ברוב הזמן, עם ממטרים קצרים.",
      "בתאריכי מסיבת הירח המלא המחירים בהאד רין קופצים ומלונות מתמלאים מוקדם.",
    ],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות), ממשיכים בטיסת פנים לקוסמוי ומשם במעבורת לקופנגן. אפשר גם לטוס לסוראט תאני ולהמשיך בהסעה ומעבורת."], 
      ["מעבורת מקוסמוי", "כחצי שעה עד שעה, תלוי בחברה ובנמל."],
      ["בתוך האי", "טנדרים ומוניות. הדרכים תלולות."],
      ["קטנוע", "לא מומלץ: הכבישים תלולים ומפותלים."],
    ],
    mustSee: [
      ["מסיבת הירח המלא בהאד רין", "מסיבת החוף המפורסמת, שמתקיימת בכל חודש סביב הירח המלא."],
      ["מסיבת חצי הירח", "מסיבה בג׳ונגל שמתקיימת כמה פעמים בחודש."],
      ["מסיבת הג׳ונגל", "מסיבת לילה בג׳ונגל ליד בן טאי."],
      ["בוטל ביץ׳ (האד קואט)", "חוף מבודד בצפון האי, מגיעים בסירה."],
      ["קו מה", "אי קטן מחובר בלשון חול, עם שנורקל טוב."],
      ["שוק הלילה בתונג סאלה", "אוכל רחוב ואווירה מקומית."],
      ["תצפית דומסילה", "נוף פנורמי על האי."],
      ["מפל טאן סדט", "מפל ומסלול הליכה בג׳ונגל."],
    ],
    families: [
      ["חופי הצפון", "צ׳אלוקלום ומאה האד, עם מים רגועים יחסית."],
      ["קו מה", "שנורקל קל."],
      ["חוף טונג נאי פאן", "מפרץ רחב ושקט בצפון־מזרח האי, נוח למשפחות."],
    ],
    couples: [
      ["שקיעה בחוף המערבי", "סרי טאנו והאד יאו."],
      ["ריזורט בטונג נאי פאן", "מפרץ יוקרתי ושקט."],
      ["יוגה ומרכזי בריאות", "בעיקר בצד המערבי."],
    ],
    dayTrips: [
      ["שמורת אנג טונג", "שייט יום."],
      ["קו טאו", "שנורקל וצלילה."],
      ["קו ננג יואן", "שלושה איים קטנים שמחוברים בלשון חול, ליד קו טאו."],
    ],
    food: ["בשוק של תונג סאלה יש מבחר גדול של אוכל רחוב.", "בהאד רין ובסרי טאנו יש מסעדות בינלאומיות.",
      "מסעדה מומלצת במדריך מישלן (Bib Gourmand, לא כשרה): Dear Phangan, מסעדה שקטה בגינה עם תפריט הפתעה שמשתנה לפי השוק. מכינים מספר מנות מוגבל בכל יום, ולכן חובה להזמין מראש."],
    shop: ["בטונג סלה, ליד המזח, נפתח בכל שבת בערב רחוב הולכי רגל (Walking Street) עם אוכל ומלאכת יד.", "בטונג סלה יש גם שוק לילה לאוכל שפתוח כל ערב."],
    kosher: "בקופנגן יש בית חב״ד ועוד כמה מקומות כשרים. ברשימת הכשר במדריך יש את כל המקומות עם ניווט.",
    itinerary: [
      ["יום 1", "הגעה במעבורת ומנוחה."],
      ["יום 2", "שייט לבוטל ביץ׳."],
      ["יום 3", "תצפית דומסילה, מפל טאן סדט ושקיעה במערב."],
      ["יום 4", "קו מה ושוק הלילה בתונג סאלה."],
    ],
    tips: [
      "במסיבות שומרים על הכוס, לא מקבלים משקה מזרים ונשארים בקבוצה.",
      "בגלל דרכים תלולות, עדיף מלון שמציע הסעות.",
      "מעבורות תלויות במזג האוויר. משאירים זמן ביום החזרה לטיסה.",
    ],
  },
  phi: {
    tagline: "האי המפורסם בתמונות: מים טורקיזיים, צוקים ומפרץ מאיה",
    intro: [
      "קו פי פי הוא אחד המקומות היפים בתאילנד. אין בו כבישים ומכוניות, והכול מתנהל ברגל ובסירות.",
      "רבים מגיעים לשייט יום, אבל לילה או שניים באי מאפשרים לראות אותו גם אחרי שהסירות עוזבות.",
    ],
    facts: [
      ["כמה ימים", "2–3 ימים"],
      ["עונה מומלצת", "נובמבר עד אפריל"],
      ["עונת גשמים", "מאי עד אוקטובר, עם ים גלי"],
      ["איך מגיעים", "מעבורת מפוקט או מקראבי"],
    ],
    when: [
      "נובמבר עד אפריל: ים רגוע, שייטים כל יום, והאי עמוס.",
      "מאי עד אוקטובר: מעבורות יכולות להתבטל. מפרץ מאיה סגור בכל שנה בין 1 באוגוסט ל־30 בספטמבר לשיקום הטבע.",
    ],
    getting: [["מישראל", "טסים לפוקט (יש טיסות ישירות) או לקראבי, וממשיכים במעבורת לאי."], 
      ["מעבורת", "מנמל ראסאדה בפוקט או מנמל קלונג ג׳ילד בקראבי, כשעה וחצי עד שעתיים."],
      ["באי", "אין כבישים. הולכים ברגל, ולחופים המרוחקים מגיעים בסירה."],
      ["מזוודות", "בנמל יש סבלים עם עגלות שמובילים למלון בתשלום."],
    ],
    mustSee: [
      ["מפרץ מאיה", "המפרץ המפורסם באי פי פי ליי. מגיעים בסירה למזח שמאחורי המפרץ והולכים ברגל לחוף. אסור לשחות במפרץ."],
      ["תצפית פי פי", "טיפוס קצר לנוף על שני המפרצים. מומלץ בשקיעה."],
      ["פילה לגון", "לגונה סגורה בין צוקים, עם מים טורקיזיים."],
      ["אי במבו", "חוף לבן ושנורקל."],
      ["חוף לו דאלום", "חוף המסיבות של טונסאי, עם מופעי אש בלילה."],
    ],
    families: [
      ["חוף לונג ביץ׳", "מים רגועים יחסית."],
      ["שייט שנורקל", "מים צלולים ושוניות."],
      ["חוף הקופים", "חוף קטן שמגיעים אליו בסירה או בקיאק, עם קופים על החוף."],
    ],
    couples: [
      ["שקיעה בתצפית", "הנוף הכי מפורסם באי."],
      ["ריזורט בצפון האי", "חוף שקט ופרטי."],
    ],
    dayTrips: [
      ["שייט סביב פי פי ליי", "מפרץ מאיה, פילה לגון וחוף הקופים."],
      ["אי במבו", "חוף ושנורקל."],
    ],
    food: ["בכפר יש מסעדות רבות, מאוכל תאילנדי ועד פיצה.", "בערב מסעדות על החוף בלו דאלום.",
      "מסעדות מוכרות (לא כשרות): Chao Koh Restaurant על שביל ההליכה בטונסאי, עם תצוגת דגים טריים מול הכניסה (מומלץ הברקודה על הגריל); Ciao Bella, פיצה ופוקצ׳ה מתנור עצים ופסטות."],
    shop: ["בכפר טונסאי יש סמטאות של חנויות קטנות: בגדי ים, מזכרות, תיקים ומוצרי טיפוח. כדאי להשוות מחירים בין חנויות."],
    kosher: "אין מסעדה כשרה באי. המקומות הכשרים הקרובים נמצאים בפוקט ובקראבי.",
    itinerary: [
      ["יום 1", "הגעה, תצפית פי פי בשקיעה."],
      ["יום 2", "שייט סביב פי פי ליי ושנורקל."],
      ["יום 3", "חוף לונג ביץ׳ והמשך המסלול."],
    ],
    tips: [
      "מפרץ מאיה פתוח רק בשעות ובתנאים שקובעת רשות הפארקים. בודקים לפני.",
      "בכפר רועש בלילה. מי שרוצה שקט בוחר מלון מחוץ למרכז.",
    ],
  },
  cmi: {
    tagline: "העיר של צפון תאילנד: מקדשים עתיקים, הרים, שווקים ופילים",
    intro: [
      "צ׳יאנג מאי היא מרכז התרבות של הצפון: מאות מקדשים, שווקי לילה צבעוניים, שיעורי בישול והרים ירוקים מסביב.",
      "היא משלימה מצוין חופשת חופים, ומתאימה למשפחות, לזוגות ולמי שאוהב טבע ותרבות.",
    ],
    facts: [
      ["כמה ימים", "3–5 ימים"],
      ["עונה מומלצת", "נובמבר עד פברואר: נעים, ובלילות אפילו קריר"], ["עונת גשמים", "יוני עד אוקטובר, והכול ירוק"],
      ["מרץ עד אפריל", "עונת שריפות עם זיהום אוויר. פחות מומלץ"],
      ["שדה תעופה", "נמל התעופה של צ׳יאנג מאי (CNX)"],
    ],
    when: [
      "נובמבר עד פברואר: התקופה הטובה ביותר. בנובמבר נערך פסטיבל הפנסים יי פנג, יחד עם לוי קרטונג.",
      "מרץ עד אפריל: עונת השריפות בצפון, עם עשן ואיכות אוויר ירודה. מי שרגיש לזה כדאי שיימנע.",
      "יוני עד אוקטובר: עונת הגשמים, אבל הכול ירוק ויפה.",
    ],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים בטיסת פנים של כשעה לצ׳יאנג מאי."], 
      ["טיסה", "כשעה מבנגקוק, ויש גם טיסות מהאיים."],
      ["רכבת לילה", "חוויה בפני עצמה, כ־12 שעות מבנגקוק."],
      ["בעיר", "Grab, טוק טוק וסונגתאו, הטנדרים האדומים."],
      ["לטיולים מחוץ לעיר", "הכי נוח נהג פרטי ליום."],
    ],
    mustSee: [
      ["ואט פרה טאט דוי סוטפ", "המקדש על ההר, עם נוף לכל העיר."],
      ["מקדשי העיר העתיקה", "ואט צ׳די לואנג וואט פרה סינג."],
      ["שוק הרחוב של יום ראשון", "השוק הגדול של העיר העתיקה."],
      ["בזאר הלילה", "שוק לילה כל ערב."],
      ["מפל הדבק (בואה טונג)", "מפל שהסלעים שלו לא חלקים, ואפשר לטפס עליו לאורך זרימת המים."],
      ["גרנד קניון צ׳יאנג מאי", "מחצבה מוצפת עם בריכה טורקיזית, מתקני מים וקפיצות."],
      ["דוי אינתנון", "ההר הגבוה בתאילנד, עם מפלים ופגודות."],
      ["שוק וורורוט", "השוק המקומי הגדול, עם פירות, אוכל צפוני ומזכרות."],
      ["רפטינג במאה טנג", "רפטינג ושיט רפסודות במבוק בנהר מצפון לעיר."],
      ["הכפר מאה קמפונג", "כפר הררי עם בתי עץ, קפה ומפלים קטנים."],
    ],
    families: [
      ["מקלט פילים אתי", "האכלה ורחצה בלי רכיבה."],
      ["הספארי הלילי", "ספארי בנסיעה בשעות הערב."],
      ["אומגות ואטרקציות בג׳ונגל", "פארקי אקסטרים מחוץ לעיר."],
    ],
    couples: [
      ["שיעור בישול תאילנדי", "כולל סיור בשוק."],
      ["בתי קפה בנימאן", "השכונה הטרנדית של העיר."],
      ["ריזורט בהרים", "שקט ונוף."],
    ],
    dayTrips: [
      ["צ׳יאנג ראי", "המקדש הלבן והמקדש הכחול. יום ארוך."],
      ["דוי אינתנון", "יום טבע."],
      ["פאי", "בדרך מפותלת. עדיף לישון שם לילה."],
    ],
    food: ["קאו סוי, מרק קארי עם אטריות, הוא המנה של הצפון.", "השווקים מלאים באוכל מקומי זול וטעים.",
      "מסעדות מומלצות במדריך מישלן (Bib Gourmand, לא כשרות), ליד העיר העתיקה: Khao Soi Mae Sai, מקום מוכר לקאו סוי; Huen Muan Jai, מסעדת אוכל צפוני בבית עץ בסגנון לאנה עם גינה."],
    shop: ["רחוב הולכי הרגל של יום ראשון (Sunday Walking Street) ברחוב רצ׳דמנון בעיר העתיקה, ובשבת ברחוב וואלאי (Wualai): מלאכת יד צפונית, בדים ואוכל.", "הנייט בזאר (Night Bazaar) פתוח כל ערב. Maya ו־Central Festival הם הקניונים הגדולים.", "בכפר בו סאנג (Bo Sang), מחוץ לעיר, מייצרים את מטריות הנייר המצוירות המפורסמות."],
    kosher: "בצ׳יאנג מאי יש בית חב״ד. ברשימת הכשר במדריך יש את המקומות המעודכנים עם ניווט.",
    itinerary: [
      ["יום 1", "מקדשי העיר העתיקה, ובערב שוק."],
      ["יום 2", "מקלט פילים."],
      ["יום 3", "דוי סוטפ בבוקר, נימאן אחר הצהריים."],
      ["יום 4", "דוי אינתנון או צ׳יאנג ראי."],
    ],
    tips: [
      "לבוש צנוע במקדשים.",
      "בחורף הלילות קרירים. לוקחים סוודר.",
      "במקלטי פילים בוחרים מקום שלא מציע רכיבה או מופעים.",
    ],
  },
  pty: {
    tagline: "עיר חוף קרובה לבנגקוק, עם פארקי מים, אטרקציות ואיים",
    intro: [
      "פטאיה נמצאת במרחק נסיעה קצרה מבנגקוק, ויש בה הרבה מאוד אטרקציות למשפחות: פארקי מים, גנים ומופעים.",
      "חשוב לבחור אזור נכון: מרכז העיר מוכר בחיי הלילה שלו, ואילו ג׳ומטיין והצפון משפחתיים ושקטים.",
    ],
    facts: [
      ["כמה ימים", "2–4 ימים"],
      ["עונה מומלצת", "נובמבר עד פברואר"],
      ["עונת גשמים", "אמצע מאי עד אמצע אוקטובר"],
      ["איך מגיעים", "נסיעה של כשעה וחצי עד שעתיים מנמל התעופה של בנגקוק"],
    ],
    when: ["נובמבר עד פברואר: נעים ויבש.", "מרץ עד אמצע מאי: חם מאוד.", "אמצע מאי עד אמצע אוקטובר: גשמים, בדרך כלל קצרים."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים ברכב ישירות מנמל התעופה לפטאיה."], 
      ["מבנגקוק", "הסעה מסודרת או מונית ישירות מנמל התעופה."],
      ["בעיר", "Grab, וטנדרים משותפים לאורך החוף."],
    ],
    mustSee: [
      ["מקדש האמת", "מבנה עץ ענק עם גילופים, על שפת הים."],
      ["גן נונג נוץ׳", "גן בוטני ענק עם מופעים."],
      ["קו לאן", "אי עם חופים לבנים, בשייט קצר."],
      ["ווקינג סטריט", "רחוב חיי הלילה המפורסם של פטאיה."],
      ["השוק הצף של ארבעת האזורים", "שוק צף עם אוכל, מלאכות יד ושיט בסירות קטנות."],
      ["תצפית פטאיה", "נוף על כל המפרץ."],
      ["טרמינל 21 פטאיה", "קניון גדול בסגנון ערי העולם, עם מתחם אוכל."],
      ["פארק המים רמאיאנה", "פארק מים גדול עם מגלשות למבוגרים ולילדים."],
    ],
    families: [
      ["פארקי מים", "בפטאיה יש כמה פארקי מים גדולים."],
      ["Art in Paradise", "מוזיאון תמונות תלת־ממד."],
      ["גן החיות הפתוח קאו קיאו", "גן חיות גדול בטבע, בין פטאיה לבנגקוק."],
      ["אנדרווטר וורלד פטאיה", "אקווריום עם מנהרת זכוכית מתחת למים."],
    ],
    couples: [
      ["מופע קברט", "מופעים מפורסמים בעיר."],
      ["שקיעה בפראטמנק", "מסעדות עם נוף."],
    ],
    dayTrips: [
      ["קו לאן", "יום חוף."],
      [
        "קו סמט",
        "אי במחוז ראיונג. מפטאיה המשיכו בנסיעה לאזור באן פה, ומשם בסירה לקו סמט. זמני הנסיעה וההפלגה משתנים לפי עונה.",
      ],
    ],
    food: ["מבחר עצום של מסעדות ושווקי לילה.", "מאכלי ים טריים בנאקלואה.",
      "מסעדות מומלצות במדריך מישלן (Bib Gourmand, לא כשרות): Lung Shall Kitchen, מסעדה קטנה ואינטימית לאוכל תאילנדי; Krua Laew Tae R-Rom בנאקלואה, פירות ים וקארי ביתי. המקום לא נפתח אם הדייג לא הצליח באותו יום, וצריך להזמין כשבוע מראש."],
    shop: ["שוק הלילה של טפראסיט (Thepprasit), השוק הגדול בפטאיה, פתוח כל ערב מ־17:00 בערך: אוכל, בגדים ומזכרות.", "קניונים: Terminal 21 Pattaya ו־Central Pattaya על החוף."],
    kosher: "בפטאיה יש כמה מקומות כשרים. ברשימת הכשר במדריך יש את כל המקומות עם ניווט.",
    itinerary: [
      ["יום 1", "הגעה מבנגקוק, ג׳ומטיין."],
      ["יום 2", "פארק מים."],
      ["יום 3", "קו לאן."],
      ["יום 4", "מקדש האמת וגן נונג נוץ׳."],
    ],
    tips: [
      "משפחות כדאי שיבחרו בג׳ומטיין או בצפון ולא במרכז העיר.",
      "לשייט לקו לאן בוחרים חברה מסודרת, עם חגורות הצלה.",
    ],
  },
  lak: {
    tagline: "חופים ארוכים ושקטים, ריזורטים גדולים ושערי הכניסה לאיי סימילן",
    intro: [
      "קאו לאק נמצאת כשעה צפונית לנמל התעופה של פוקט. היא שקטה ומשפחתית בהרבה, עם חופים ארוכים וריזורטים טובים.",
      "זה המקום לצאת ממנו לאיי סימילן, אחת משמורות הצלילה והשנורקל היפות בעולם.",
    ],
    facts: [
      ["כמה ימים", "4–6 ימים"],
      ["עונה מומלצת", "נובמבר עד אפריל"],
      ["עונת גשמים", "מאי עד אוקטובר. חלק מהעסקים עובדים במתכונת מצומצמת"],
      ["שדה תעופה", "נמל התעופה של פוקט (HKT), כשעה עד שעה וחצי נסיעה"],
    ],
    when: [
      "נובמבר עד אפריל: ים רגוע, ושמורות האיים פתוחות.",
      "מאי עד אוקטובר: עונת המונסון. פארק איי סימילן סגור בחלק מהתקופה. בדקו את הודעות רשות הפארקים לפני הזמנת שיט.",
    ],
    getting: [["מישראל", "טסים לפוקט (יש טיסות ישירות) וממשיכים בהסעה צפונה לקאו לאק."], 
      ["מנמל התעופה של פוקט", "הסעה מסודרת, כשעה עד שעה וחצי."],
      ["באזור", "מוניות ומלונות עם הסעות. המרחקים בין החופים גדולים."],
    ],
    mustSee: [
      ["איי סימילן", "שייט יום בסירה מהירה לשנורקל וחופים לבנים."],
      ["אנדרטת הצונאמי וסירת המשטרה 813", "מקום הנצחה מרגש באזור באנג ניאנג."],
      ["שוק באנג ניאנג", "שוק מקומי עם אוכל, פירות ומזכרות, בימי שני, רביעי ושבת אחר הצהריים ובערב."],
      ["מפל צ׳ונג פה", "מפל קרוב בשמורה."],
    ],
    families: [
      ["חופי קוק קאק ובאנג ניאנג", "רחבים ושקטים."],
      ["ריזורטים עם מועדוני ילדים", "קאו לאק מתאימה מאוד למשפחות."],
      ["הפארק הלאומי קאו לאק–לאם רו", "שבילי הליכה קצרים ביער וחוף שקט בכניסה לפארק."],
    ],
    couples: [
      ["שקיעה על החוף", "החופים פונים מערבה."],
      ["ריזורט בפקרנג", "שקט ופרטיות."],
    ],
    dayTrips: [
      ["איי סימילן", "יום שלם."],
      ["קאו סוק", "ג׳ונגל ואגם, כשעה וחצי נסיעה."],
      ["מפרץ פאנג נגה", "שייט בין צוקים."],
    ],
    food: ["מסעדות לאורך הכביש הראשי ובנאנג טונג.", "שוק באנג ניאנג לאוכל מקומי.",
      "מסעדה מומלצת במדריך מישלן (Bib Gourmand, לא כשרה): Krachang Khao Lak, מסעדת פירות ים טריים, רובם חיים."],
    shop: ["שוק באנג ניאנג (Bang Niang), ליד מוזיאון הצונאמי, הוא השוק הגדול בקאו לאק. הוא פתוח בימי שני, רביעי ושבת אחר הצהריים: אוכל, פירות, בגדים ומזכרות.", "לאורך הכביש הראשי בנאנג טונג יש חנויות בגדים, חייטים ומזכרות."],
    kosher: "אין מסעדה כשרה בקאו לאק. המקומות הכשרים הקרובים נמצאים בפוקט.",
    itinerary: [
      ["יום 1", "הגעה ומנוחה."],
      ["יום 2", "שייט לאיי סימילן."],
      ["יום 3", "יום חוף, ואם זה יום שני, רביעי או שבת, שוק באנג ניאנג אחר הצהריים."],
      ["יום 4", "טיול יום לקאו סוק."],
    ],
    tips: [
      "את השייט לסימילן מזמינים מראש, ומשאירים יום גיבוי בגלל מזג אוויר.",
      "בעונת הגשמים בודקים שהמלון פתוח במלואו.",
    ],
  },
  lan: {
    tagline: "חופי אנדמן ובתי עץ בעיר העתיקה",
    intro: ["קו לנטה הוא אי ארוך ורגוע בחוף אנדמן, עם חופים רחבים ופחות המולה מפוקט ומקראבי. רוב המלונות יושבים לאורך החוף המערבי, וככל שיורדים דרומה נעשה שקט יותר.", "בצד המזרחי נמצאת לנטה העתיקה, רחוב של בתי עץ על המים. מהאי יוצאים לשייט ארבעת האיים ולקו רוק."],
    facts: [["כמה לילות", "3–6 לילות"], ["עונה מומלצת", "נובמבר עד אפריל"], ["עונת גשמים", "מאי עד אוקטובר: ים גלי, וחלק מהמקומות סגורים"], ["איך מגיעים", "דרך קראבי, או במעבורת בעונה"]],
    when: ["העונה הטובה היא נובמבר עד אפריל, כשהים רגוע והשייטים יוצאים.", "ממאי עד אוקטובר הים גלי, וחלק מהמלונות והמסעדות באי סגורים."],
    getting: [["מישראל", "טסים לקראבי בטיסה עם עצירה אחת, או לבנגקוק ומשם בטיסת פנים לקראבי, וממשיכים ברכב לאי."], ["מקראבי", "נסיעה ברכב או במיניבוס מנמל התעופה של קראבי, כולל מעבר קצר לאי."], ["בים", "בעונה יש מעבורות מפוקט, מקו פי פי ומאו נאנג."], ["בתוך האי", "טוק טוק, מוניות וקטנועים. האי ארוך, והנסיעה מצפון לדרום לוקחת זמן."]],
    mustSee: [
      ["לנטה העתיקה", "רחוב של בתי עץ ישנים על כלונסאות מעל המים, עם מסעדות וחנויות קטנות."],
      ["סלאדן", "כפר הנמל בצפון האי. כאן עוגנות המעבורות, ויש מסעדות על המים, חנויות וסוכנויות טיולים."],
      ["פראה אה", "לונג ביץ׳, חוף ארוך ורחב במערב האי, עם מלונות ומסעדות על החול."],
      ["חוף קאנטיאנג", "מפרץ יפה בדרום־מערב האי, עם חוף רגוע ושקיעות."],
      ["הפארק הלאומי מו קו לנטה", "קצה האי הדרומי, עם מגדלור, חוף ושביל טבע קצר."],
    ],
    families: [
      ["חוף פראה אה (לונג ביץ׳)", "חוף ארוך ורחב עם מסעדות ומלונות למשפחות."],
      ["חוף קלונג דאו", "חוף נוח ושקט, עם מים רגועים ברוב העונה."],
    ],
    couples: [
      ["שקיעה בחוף קאנטיאנג", "בר או מסעדה על החוף בשעת השקיעה."],
      ["ריזורט בחופי הדרום", "החופים הדרומיים שקטים יותר ומתאימים לחופשה רגועה."],
    ],
    dayTrips: [
      ["שייט ארבעת האיים", "שנורקל, חופים ומערת האמרלד בקו מוק."],
      ["קו רוק", "שני איים עם מים צלולים במיוחד, מתאים לשנורקל."],
      ["קו פי פי", "שייט יום או מעבר לכמה לילות."],
    ],
    food: ["מסעדות דגים על המים בסלאדן ובלנטה העתיקה.",
      "מסעדות מוכרות (לא כשרות): Time for Lime, מסעדה תאילנדית פתוחה ליד החוף, מומלצת במיוחד במדריך Fodor's; Pinto בלנטה העתיקה, עם נוף לים, פירות ים ואוכל תאילנדי ותפריט צמחוני נפרד; Black Coral, מסעדת פירות ים מומלצת."],
    shop: ["בעיר העתיקה של לנטה (Lanta Old Town) יש חנויות של מלאכת יד, בדים וגלריות בבתי עץ ישנים על המים.", "בסלאדן, בצפון האי, מרוכזות רוב החנויות והשווקים הקטנים."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בפוקט.",
    itinerary: [["יום 1", "הגעה, חוף ושקיעה בפראה אה."], ["יום 2", "שייט ארבעת האיים, כולל מערת האמרלד."], ["יום 3", "לנטה העתיקה בבוקר, ואחר הצהריים חוף קאנטיאנג."], ["יום 4", "הפארק הלאומי מו קו לנטה בדרום האי, או שייט לקו רוק."]],
    tips: ["בעונת הגשמים חלק מהמלונות והמסעדות באי סגורים, והשייטים תלויים במצב הים.", "האי ארוך. בדקו כמה רחוק המלון מסלאדן ומהחופים שתרצו לבקר בהם."],
  },
  tao: {
    tagline: "מפרצים קטנים ושנורקלינג במפרץ תאילנד",
    intro: ["קו טאו הוא אי קטן במפרץ תאילנד, שידוע בעיקר בצלילה ובשנורקלינג. רוב המלונות, המסעדות ובתי הספר לצלילה נמצאים סביב חוף סאירי.", "מגיעים אליו רק במעבורת: מקוסמוי, מקופנגן או מצ׳ומפון. לכן נוח לשלב אותו עם שני האיים השכנים."],
    facts: [["כמה לילות", "2–4 לילות"], ["עונה מומלצת", "פברואר עד אוגוסט"], ["עונת גשמים", "אוקטובר עד דצמבר"], ["איך מגיעים", "מעבורת מקוסמוי, מקופנגן או מצ׳ומפון"]],
    when: ["פברואר עד אוגוסט מתאימים לחוף, לשנורקל ולצלילה.", "באוקטובר עד דצמבר יורד יותר גשם, הים גלי, והמעבורות עלולות להתבטל."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות), ממשיכים בטיסת פנים לקוסמוי ומשם במעבורת מהירה לקו טאו."], ["מקוסמוי ומקופנגן", "מעבורות מהירות כמה פעמים ביום."], ["מבנגקוק", "טיסה או רכבת לצ׳ומפון, ומשם מעבורת."], ["באי", "מוניות טנדר, ובין החופים גם סירות ארוכות זנב."]],
    mustSee: [
      ["מפרץ או לוק", "מפרץ קטן בדרום־מזרח האי, עם מים צלולים ושנורקל קרוב לחוף."],
      ["מאה האד", "כפר המזח. כאן יורדים מהמעבורת, ויש חנויות, מסעדות וסוכנויות."],
      ["סאירי", "החוף הארוך והמרכזי של האי, עם רוב המלונות, הברים ובתי הספר לצלילה."],
      ["קו ננג יואן", "שלושה איים קטנים שמחוברים בלשון חול, עם תצפית מפורסמת."],
      ["תצפית ג׳ון סוואן", "תצפית על שני מפרצים בדרום האי. העלייה קצרה ותלולה."],
      ["צלילה", "קו טאו הוא אחד המקומות הפופולריים בעולם להוצאת רישיון צלילה."],
    ],
    families: [
      ["שנורקל במפרץ טנוטה", "מפרץ מוגן עם מים רדודים ודגים צבעוניים."],
      ["שארק ביי", "מפרץ שנורקל בדרום, שבו אפשר לפעמים לראות כרישי שונית קטנים ולא מסוכנים."],
    ],
    couples: [
      ["שקיעה על החוף המערבי", "ברים ומסעדות על החוף בשעת השקיעה."],
      ["ריזורט עם נוף לים", "מלונות על צלע הגבעה בדרום ובמזרח האי."],
    ],
    dayTrips: [
      ["שייט סביב האי", "שנורקל בכמה מפרצים ועצירה בקו ננג יואן."],
      ["קופנגן וקוסמוי", "מעבר בסירה לאיים השכנים."],
    ],
    food: ["בסאירי ובמאה האד יש מסעדות מכל הסוגים, ובערב צולים דגים על החוף.",
      "מסעדה מומלצת במדריך Fodor's (לא כשרה): Gambero Rosso Andrea, מסעדה איטלקית."],
    shop: ["בסאירי ובמאה האד יש חנויות קטנות של בגדי ים, ציוד צלילה ומזכרות. אין באי קניונים."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בקוסמוי.",
    itinerary: [["יום 1", "הגעה במעבורת למאה האד, ושקיעה בסאירי."], ["יום 2", "קו ננג יואן בבוקר, ושנורקל."], ["יום 3", "מפרץ או לוק ותצפית ג׳ון סוואן."], ["יום 4", "צלילת היכרות או שייט סביב האי."]],
    tips: ["המעבורות תלויות במזג האוויר. אל תקבעו טיסה הביתה ביום שבו חוזרים מהאי.", "בשנורקל לא דורכים על האלמוגים ולא נוגעים בהם."],
  },
  cha: {
    tagline: "יער טרופי, מפלים וחופים במחוז טראט",
    intro: ["קו צ׳אנג הוא אי גדול והררי במזרח תאילנד, קרוב לגבול קמבודיה, ורובו מכוסה יער. החופים והמלונות נמצאים בצד המערבי.", "מגיעים אליו בנסיעה מבנגקוק או בטיסה לטראט, ואז במעבורת קצרה. מדרום האי יוצאים שייטי שנורקל לאיים הקטנים."],
    facts: [["כמה לילות", "3–6 לילות"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "מאי עד אוקטובר"], ["איך מגיעים", "נסיעה לטראט ומעבורת"]],
    when: ["התקופה המומלצת היא נובמבר עד פברואר, כשמזג האוויר נעים ויבש. גם מרץ ואפריל יבשים, אבל חמים יותר.", "ממאי עד אוקטובר גשום יותר והים גלי. שוחים רק במקומות מסומנים."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים ברכב או בטיסת פנים לטראט, ומשם במעבורת לאי."], ["מבנגקוק", "נסיעה של כחמש שעות למזח בטראט, או טיסה לטראט, ואז מעבורת של כחצי שעה."], ["באי", "טנדרים משותפים נוסעים לאורך החוף המערבי."]],
    mustSee: [
      ["מפל קלונג פלו", "המפל המוכר באי, בתוך הפארק הלאומי. הולכים אליו בשביל קצר ביער, ואפשר לטבול בבריכה."],
      ["באנג באו", "כפר דייגים על מזח ארוך בדרום האי, עם מסעדות דגים וחנויות. מכאן יוצאים שייטי השנורקל."],
      ["ווייט סנד ביץ׳", "החוף הארוך והמפותח באי, עם מלונות, מסעדות וחנויות."],
      ["לונלי ביץ׳", "חוף באווירת תרמילאים עם ברים בערב."],
      ["כפר הדייגים סלאק פט", "כפר על כלונסאות מעל המים במזרח האי."],
    ],
    families: [
      ["חוף קלונג פראו", "חוף רחב ושקט יחסית, נוח למשפחות."],
      ["קיאקים במנגרובים", "שיט קיאק שקט באזור סלאק פט."],
    ],
    couples: [
      ["שקיעה בווייט סנד ביץ׳", "בר או מסעדה על החוף בשעת השקיעה."],
      ["ריזורט בקאי באה", "מפרץ שקט עם ריזורטים ונוף לאיים."],
    ],
    dayTrips: [["שייט שנורקל לאיים בדרום", "שייט יום לאיי קו רנג וקו וואי, עם מים צלולים."]],
    food: ["בבאנג באו יש מסעדות דגים על המזח, ולאורך החוף המערבי מבחר גדול של מסעדות.",
      "מסעדה מוכרת (לא כשרה): Jae Eiw Seafood, מסעדת דגים ופירות ים פשוטה וותיקה, שתאילנדים רבים מדרגים בין הטובות במחוז."],
    shop: ["לאורך ווייט סנד ביץ׳ (White Sand Beach) יש רחוב של חנויות בגדים ומזכרות.", "בכפר הדייגים באנג באו יש חנויות על המזח, בעיקר תכשיטים, צדפים ומזכרות."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בפטאיה.",
    itinerary: [["יום 1", "הגעה במעבורת, וחוף ווייט סנד ביץ׳."], ["יום 2", "מפל קלונג פלו בבוקר, ואחר הצהריים חוף."], ["יום 3", "כפר הדייגים באנג באו, ושייט שנורקל לאיים בדרום."], ["יום 4", "סלאק פט בצד המזרחי, או יום חוף בלונלי ביץ׳."]],
    tips: ["הכביש באי תלול ומפותל. מי שלא רגיל לקטנוע עדיף שייסע בטנדרים המשותפים.", "למפל קלונג פלו הולכים ברגל מהחניה. נעליים נוחות עדיפות על כפכפים."],
  },
  cri: {
    tagline: "אמנות, מקדשים וטיולים בצפון תאילנד",
    intro: ["צ׳יאנג ראי היא העיר הצפונית ביותר במסלול הרגיל בתאילנד. היא ידועה במקדשים של אמנים בני זמננו: המקדש הלבן, המקדש הכחול והבית השחור.", "אפשר להגיע לטיול יום ארוך מצ׳יאנג מאי, אבל לילה או שניים מאפשרים להמשיך גם למשולש הזהב."],
    facts: [["כמה לילות", "2–3 לילות"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "יוני עד אוקטובר"], ["איך מגיעים", "מצ׳יאנג מאי בכביש, או טיסה מבנגקוק"]],
    when: ["נובמבר עד פברואר הם החודשים הנעימים, עם בקרים קרירים.", "במרץ–אפריל חם ויש עשן משריפות חקלאיות. מיוני עד אוקטובר יורד גשם."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים בטיסת פנים לצ׳יאנג ראי."], ["מצ׳יאנג מאי", "כשלוש עד ארבע שעות באוטובוס או ברכב."], ["מבנגקוק", "טיסת פנים של כשעה ורבע."], ["בעיר", "המקדשים המרכזיים נמצאים מחוץ למרכז. מגיעים אליהם במונית, ב־Grab או עם נהג."]],
    mustSee: [
      ["המקדש הלבן", "ואט רונג קון, מקדש לבן כולו שעיצב האמן צ׳לרמצ׳אי קוסיטפיפאט. האתר המוכר ביותר בעיר."],
      ["המקדש הכחול", "ואט רונג סואה טן, מקדש בכחול עמוק ובזהב, עם פסל בודהה לבן גדול."],
      ["מרכז העיר", "שוק הלילה, מגדל השעון ומסעדות, במרחק הליכה זה מזה."],
      ["הבית השחור (באן דאם)", "מוזיאון של אמן תאילנדי, עם מבנים כהים ויצירות מעץ."],
      ["ואט הואי פלה קאנג", "פסל לבן ענק של אלת הרחמים, עם תצפית מלמעלה."],
      ["מגדל השעון", "בערב יש בו מופע אור וצלילים קצר."],
    ],
    families: [
      ["שוק הלילה", "שוק ערב עם אוכל רחוב והופעות."],
      ["פארק סינגהה", "פארק גדול עם מטעי תה, פרחים ורכבת תיירים."],
    ],
    couples: [["מטעי התה בהרים", "באזור דוי מאה סלונג יש מטעי תה ונוף הרים."]],
    dayTrips: [
      ["משולש הזהב", "המפגש בין תאילנד, לאוס ומיאנמר על נהר המקונג."],
      ["דוי מאה סלונג", "כפר הררי עם מטעי תה ותרבות סינית־יונאנית."],
      ["מאה סאי", "עיירת הגבול הצפונית של תאילנד, עם שוק גדול."],
    ],
    food: ["קאו סוי, מרק קארי עם אטריות, הוא המנה של הצפון. בשוק הלילה יש מתחם אוכל גדול.",
      "מסעדות מקומיות מוכרות (לא כשרות): Khao Soi Phor Jai, מקום ותיק לקאו סוי במרכז העיר; Phu Lae, מסעדת אוכל צפוני בדרך פאהוניותין, ידועה בקארי החזיר הבורמזי (גאנג הנג לה)."],
    shop: ["רחוב הולכי הרגל של שבת ברחוב טאנאלאי (Thanalai), במרכז העיר: מלאכת יד, מוצרים מקומיים ואוכל.", "ביום ראשון בערב נפתח שוק לילה ברחוב סאן קונג נוי (San Khong Noi), עם אוכל והופעות.", "הנייט בזאר של צ׳יאנג ראי פתוח כל ערב ליד תחנת האוטובוסים הישנה."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בצ׳יאנג מאי.",
    itinerary: [["יום 1", "המקדש הלבן, ובערב מגדל השעון ושוק הלילה."], ["יום 2", "המקדש הכחול, הבית השחור וואט הואי פלה קאנג."], ["יום 3", "משולש הזהב ומאה סאי."]],
    tips: ["למקדשים נכנסים בלבוש שמכסה כתפיים וברכיים.", "במרץ–אפריל בדקו את איכות האוויר לפני שקובעים תאריכים."],
  },
  hua: {
    tagline: "חופשת חוף עם שווקים וטיולים מחוץ לעיר",
    intro: ["הואה הין היא עיר חוף ותיקה במרחק נסיעה מבנגקוק, בלי טיסת פנים ובלי מעבורת. האווירה משפחתית ורגועה יותר מבפטאיה.", "בעיר יש שווקי לילה, חוף ארוך ופארקי מים. מחוצה לה נמצאים ארמון הקיץ מריגדאיוואן, מערת פראיה נקון ופארק קאנג קראצ׳אן."],
    facts: [["כמה לילות", "3–5 לילות"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "ספטמבר–אוקטובר הם החודשים הגשומים ביותר"], ["איך מגיעים", "כשעתיים וחצי עד שלוש שעות נסיעה מבנגקוק"]],
    when: ["נובמבר עד פברואר הם החודשים הנעימים ביותר.", "מרץ עד מאי חמים מאוד, ובספטמבר–אוקטובר יורד הכי הרבה גשם."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים ברכב או ברכבת להואה הין."], ["מבנגקוק", "כשעתיים וחצי עד שלוש שעות ברכב, או רכבת."], ["בעיר", "טוק טוק, טנדרים ירוקים בקו קבוע לאורך הכביש הראשי, ו־Grab."]],
    mustSee: [
      ["קאו טאקיאב", "גבעה בקצה הדרומי של החוף, עם מקדש, פסל בודהה גדול וקופים."],
      ["תחנת הרכבת", "תחנת עץ ישנה בצבעי אדום וקרם, מסמלי העיר."],
      ["מרכז הואה הין", "האזור שבין החוף לשוק הלילה, עם מסעדות, חנויות ורוב המלונות הוותיקים."],
      ["שוק הלילה של הואה הין", "שוק ערב במרכז העיר עם פירות ים ודוכנים."],
      ["שוק סיקדה", "שוק אמנים ויוצרים בסופי שבוע."],
      ["ארמון מריגדאיוואן", "ארמון קיץ מעץ על החוף, בין צ׳ה אם להואה הין. פתוח למבקרים בימי שישי עד ראשון, וחלק מהמבנים בשיפוץ."],
    ],
    families: [
      ["פארק המים ואנה נאווה", "פארק מים גדול בעיר."], ["סנטוריני פארק", "פארק שעשועים בסגנון יווני בצ׳ה אם, עם מתקנים לילדים וחנויות."], ["קאו טאקיאב", "הקופים על הגבעה והחוף השקט בדרום העיר."],
    ],
    couples: [
      ["ארוחת ערב על החוף", "מסעדות על החוף בדרום העיר."],
      ["כרם מונסון ואלי", "כרם בהרים עם טעימות יין ונוף. נקרא בעבר הואה הין הילס."],
    ],
    dayTrips: [
      ["מערת פראיה נקון", "מערה עם ביתן מלכותי שאור השמש נכנס אליו מלמעלה, בפארק סאם רוי יוד."],
      ["הפארק הלאומי קאנג קראצ׳אן", "הפארק הלאומי הגדול בתאילנד, עם טבע וציפורים."],
    ],
    food: ["העיר ידועה במסעדות הדגים שלה, ובשוק הלילה יש דוכני אוכל רבים.",
      "מסעדות מוכרות (לא כשרות): Chaolay, מסעדת דגים ופירות ים ותיקה על המזחים במרכז העיר; Koti, מסעדה תאילנדית־סינית ותיקה ואהובה במרכז; Supatra-by-the-Sea, מסעדה תאילנדית על הים בחוף קאו טאקיאב.",
      "⭐ הכי מומלצת: Ogen (עוגן), מסעדה ישראלית וים־תיכונית בגינה טרופית בסוי הואה הין 94, שנבחרה ל־Fodor's Choice, הדירוג הגבוה של מדריך Fodor's. זה המקום לאוכל ישראלי אמיתי בתאילנד: כמה סוגי חומוס, פלאפל, סביח בלאפה, שניצל, שקשוקה ומעורב ירושלמי, לצד קובה עיראקית, סיגרים מרוקאים ומרק תימני. מהגריל: שיפודים, אנטריקוט וקבב, ומגשי הגריל המעורבים הם מנת הדגל. יש סימון למנות טבעוניות וצמחוניות. יושבים בגינה ירוקה עם ביתנים פתוחים, דשא ליד הבריכה ופנסי פסיפס שנדלקים בערב. אחרי כמה ימים של אוכל תאילנדי, זו הארוחה עם טעם של בית שכולם מחכים לה, למשפחות עם ילדים, לזוגות ולחברים."],
    foodPhotos: [{ src: "photos/hua-ogen-entrance.jpg", alt: "הכניסה למסעדת עוגן בסוי הואה הין 94" }, { src: "photos/hua-ogen-feast.jpg", alt: "שולחן מלא בסלטים, שיפודים וממרחים במסעדת עוגן בהואה הין" }],
    foodNav: { n: "עוגן", q: "OGEN Restaurant, Soi Hua Hin 94, Hua Hin", site: "https://ogen-restaurant.com/he" },
    shop: ["שוק Cicada ולידו שוק Tamarind פתוחים בימי שישי, שבת וראשון אחר הצהריים ובערב: אמנות, מלאכת יד, אוכל ומוזיקה חיה.", "שוק הלילה של הואה הין במרכז העיר פתוח כל ערב. Bluport הוא הקניון הגדול בעיר."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בבנגקוק.",
    itinerary: [["יום 1", "הגעה, חוף, ובערב שוק הלילה."], ["יום 2", "קאו טאקיאב ותחנת הרכבת. בסוף השבוע, בערב, שוק סיקדה."], ["יום 3", "ארמון מריגדאיוואן או פארק מים."], ["יום 4", "מערת פראיה נקון."]],
    tips: ["שוק סיקדה פועל בסופי שבוע.", "למערת פראיה נקון מגיעים בהליכה תלולה. יוצאים מוקדם בבוקר, עם מים ונעליים סגורות."],
  },
  kol: {
    tagline: "טיול חופים מול פטאיה",
    intro: ["קו לאן הוא אי קטן מול פטאיה, עם חופים חוליים ומים צלולים יותר מאלה של העיר. רוב המבקרים מגיעים לטיול יום במעבורת ממזח באלי האי.", "אפשר גם להישאר ללילה, ולראות את האי אחרי שהמעבורת האחרונה יוצאת."],
    facts: [["כמה זמן", "טיול יום, או לילה אחד"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "מאי עד אוקטובר"], ["איך מגיעים", "מעבורת מפטאיה"]],
    when: ["נובמבר עד פברואר נעימים יותר ליום חוף.", "ממאי עד אוקטובר גשום יותר, והים יכול להיות גלי."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות), נוסעים לפטאיה וממשיכים במעבורת לאי."], ["מפטאיה", "מעבורת ממזח באלי האי, כ־45 דקות, או סירה מהירה, כרבע שעה."], ["באי", "טנדרים משותפים ומוניות אופנוע בין המזח לחופים."]],
    mustSee: [
      ["טאוון", "החוף הגדול והעמוס באי, עם מסעדות, כיסאות נוח ופעילויות ים."],
      ["סאמה", "חוף רחב ושקט יותר, עם מים צלולים."],
      ["נא באן", "כפר המזח הראשי. כאן עוגנות המעבורות מפטאיה."],
      ["חוף טיין", "חוף שקט יחסית עם מים צלולים."],
      ["חוף נואל", "חוף קטן ופחות עמוס מטאוון."],
    ],
    families: [["ספורט ימי", "בחופים הגדולים יש בננה בוט, פאראסייל ושנורקל."]],
    couples: [["לינה באי", "מי שנשאר לישון רואה את האי שקט אחרי שהסירות חוזרות לפטאיה."]],
    dayTrips: [["פטאיה", "כרבע שעה בסירה מהירה או כ־45 דקות במעבורת."]],
    food: ["בחופים הגדולים יש מסעדות דגים פשוטות. מי שצריך אוכל כשר מביא אותו מפטאיה."],
    shop: ["ליד המזח בכפר נא באן (Naban) יש חנויות קטנות ודוכנים של מזכרות ובגדי ים. לקניות גדולות עדיף בפטאיה."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בפטאיה.",
    itinerary: [["בוקר", "מעבורת ממזח באלי האי, וחוף טאוון."], ["אחר הצהריים", "חוף סאמה או חוף טיין, וחזרה במעבורת לפני הערב."]],
    tips: ["בדקו את שעת המעבורת האחרונה חזרה לפני שיוצאים לחוף.", "בסופי שבוע ובחגים האי עמוס. באמצע השבוע רגוע יותר."],
  },
  kan: {
    tagline: "נהר הקוואי, אתרי זיכרון ומפלים",
    intro: ["קנצ׳נבורי נמצאת ממערב לבנגקוק, על נהר הקוואי. היא מוכרת בזכות הגשר ומסילת הרכבת שנבנו במלחמת העולם השנייה, ובזכות מפלי אראוואן.", "אפשר להגיע לטיול יום ארוך מבנגקוק. לילה או שניים, למשל בבית צף על הנהר, מאפשרים לראות גם את המפלים וגם את אתרי הזיכרון."],
    facts: [["כמה לילות", "2–3 לילות"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "יוני עד אוקטובר"], ["איך מגיעים", "ברכב או ברכבת מבנגקוק"]],
    when: ["נובמבר עד פברואר נעימים לטיול.", "בעונת הגשמים, מיוני עד אוקטובר, המפלים מלאים יותר, והשבילים רטובים וחלקים."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים ברכב לקנצ׳נבורי."], ["מבנגקוק", "כשעתיים וחצי עד שלוש ברכב, או רכבת מתחנת תונבורי."], ["באזור", "למפלי אראוואן ולמעבר הלפייר נוסעים כשעה עד שעה וחצי מהעיר. נוח עם נהג."]],
    mustSee: [
      ["הגשר על נהר הקוואי", "גשר הברזל של מסילת המוות. אפשר ללכת עליו ברגל, ורכבות עדיין חוצות אותו. טיול היום הפופולרי מבנגקוק משלב את הגשר, נסיעה ברכבת על מסילת המוות ומפלי אראוואן."],
      ["מפלי אראוואן", "שבע מדרגות של מפלים ובריכות בצבע טורקיז, בפארק לאומי. אפשר לטבול בבריכות."],
      ["נהר הקוואי", "לאורך הנהר יש מסעדות, בתי הארחה ובתים צפים."],
      ["בית הקברות של בעלות הברית", "בית קברות מטופל של חיילים שנפלו בבניית מסילת המוות."],
      ["מוזיאון מסילת תאילנד–בורמה", "מוזיאון שמסביר את סיפור המסילה."],
      ["מעבר הלפייר", "קטע מסילה שנחצב בסלע, עם מוזיאון ושביל הליכה."],
    ],
    families: [
      ["רכבת מסילת המוות", "נסיעה ברכבת על המסילה ההיסטורית, כולל גשר העץ בוואנג פו."],
      ["שיט ברפסודה על הנהר", "שיט רגוע בנהר הקוואי."],
    ],
    couples: [
      ["לינה ברפסודה צפה", "בקתות על הנהר בתוך הטבע."],
      ["שקיעה על הנהר", "מסעדות על גדת הנהר."],
    ],
    dayTrips: [["הפארק הלאומי סאי יוק", "פארק עם מפלים ונהר."]],
    food: ["מסעדות צפות ומסעדות על גדת הנהר, עם דגי נהר ואוכל תאילנדי.",
      "מסעדות מוכרות (לא כשרות): Keeree Tara, מסעדה צפה עם נוף לגשר על הנהר קוואי; On's Thai-Issan, מסעדה צמחונית וטבעונית של אוכל איסאן ברחוב מאה נאם קוואי, עם שיעורי בישול."],
    shop: ["ליד הגשר על הנהר קוואי יש דוכנים ושוק קטן של מזכרות. בעיר עצמה יש שוק לילה מקומי."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בבנגקוק.",
    itinerary: [["יום 1", "הגשר על נהר הקוואי, מוזיאון המסילה ובית הקברות של בעלות הברית."], ["יום 2", "מפלי אראוואן."], ["יום 3", "מעבר הלפייר, ונסיעה ברכבת על המסילה."]],
    tips: ["במפלי אראוואן אפשר לשחות בבריכות. הביאו בגד ים ונעלי מים.", "מעבר הלפייר ובית הקברות הם אתרי זיכרון. מתלבשים ומתנהגים בהתאם."],
  },
  pai: {
    tagline: "עמק הררי, תצפיות והפסקה מהעיר",
    intro: ["פאי היא עיירה קטנה בעמק הררי, כשלוש שעות נסיעה מצ׳יאנג מאי בכביש מפותל. האווירה צעירה ורגועה.", "מסביב לעיירה יש קניון, מפלים, מעיינות חמים ותצפיות. מטיילים ביניהם עם נהג, בסיור מאורגן או בקטנוע."],
    facts: [["כמה לילות", "2–3 לילות"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "יוני עד אוקטובר"], ["איך מגיעים", "כשלוש שעות מצ׳יאנג מאי"]],
    when: ["נובמבר עד פברואר הם החודשים הנעימים. בערב ובבוקר קר.", "במרץ–אפריל חם ויש עשן משריפות חקלאיות. מיוני עד אוקטובר יורד גשם."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות), ממשיכים בטיסת פנים לצ׳יאנג מאי ומשם במיניבוס לפאי."], ["מצ׳יאנג מאי", "כשלוש שעות במיניבוס, בכביש הררי עם מאות פיתולים."], ["בפאי", "מרכז העיירה קטן, והולכים בו ברגל. לאתרים מסביב נוסעים עם נהג, בסיור מאורגן או בקטנוע."]],
    mustSee: [
      ["קניון פאי", "רכסי אדמה צרים עם נוף פתוח לעמק. מקום מוכר לשקיעה."],
      ["וואט פרה טאט מאה ין", "מקדש על גבעה מעל העיירה, עם פסל בודהה לבן גדול. עולים אליו במדרגות."],
      ["מרכז פאי", "כמה רחובות של בתי קפה, מסעדות וחנויות. בערב נפתח בהם שוק הולכי רגל."],
      ["גשר הבמבוק בון קו סו", "גשר במבוק ארוך מעל שדות אורז."],
      ["מפל מו פאנג", "מפל עם סלעים חלקים שאפשר להחליק עליהם."],
      ["המעיינות החמים טה פאי", "מעיינות חמים טבעיים בתוך פארק."],
    ],
    families: [
      ["כפר סנטיצ׳ון", "כפר סיני על גבעה, עם תה ונוף."],
      ["תצפית יון לאי", "תצפית זריחה ושקיעה מעל העמק."],
    ],
    couples: [["שקיעה בקניון", "הקניון בשעת השקיעה."]],
    dayTrips: [
      ["מערת לוד", "מערה גדולה עם נהר, שעוברים בה ברפסודה."],
      ["מאה הונג סון", "העיר הקטנה בהמשך הדרך, עם אגם ומקדשים."],
    ],
    food: ["ברחוב ההולכים יש בערב דוכני אוכל רבים, ובעיירה מבחר בתי קפה ומסעדות צמחוניות.",
      "מסעדות מומלצות במדריך Fodor's (לא כשרות): Pai Siam Bar & Bistro, טאפאס בסגנון תאילנדי, ארוחות בוקר כל היום, פיצות וקינוחים שנאפים כל יום; Maya Burger Queen, ההמבורגר הכי מומלץ בפאי לפי Lonely Planet: הכול תוצרת בית, כולל הלחמניות, ויש כמה המבורגרים צמחוניים."],
    shop: ["רחוב ההולכים (Walking Street) במרכז העיירה פעיל כל ערב: אוכל רחוב, מלאכת יד, בגדים ותכשיטים."],
    kosher:
      "חב״ד תאילנד מפרסם מסעדה בשרית כשרה בפאי. ברשימת הכשר במדריך תמצאו את פרטי המקום. בדקו שעות פעילות מול חב״ד.",
    itinerary: [["יום 1", "הגעה מצ׳יאנג מאי, ובערב רחוב ההולכים."], ["יום 2", "מפל מו פאנג, גשר הבמבוק בון קו סו, ושקיעה בקניון פאי."], ["יום 3", "המעיינות החמים טה פאי ווואט פרה טאט מאה ין."]],
    tips: ["מי שסובל מבחילות בנסיעה כדאי שייקח כדור לפני הנסיעה לפאי.", "בחורף קר בערב ובבוקר. הביאו שכבה חמה."],
  },
  ayu: {
    tagline: "מקדשים ושרידים של בירת תאילנד הקדומה",
    intro: ["איותאיה הייתה בירת ממלכת סיאם במשך יותר מ־400 שנה, עד שנחרבה ב־1767. שרידי המקדשים שלה הם אתר מורשת עולמית של אונסק״ו.", "היא נמצאת כשעה וחצי מבנגקוק, ורוב המבקרים מגיעים לטיול יום."],
    facts: [["כמה זמן", "טיול יום מבנגקוק, או לילה אחד"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "יוני עד אוקטובר, בעיקר ממטרים אחר הצהריים"], ["איך מגיעים", "כשעה וחצי מבנגקוק"]],
    when: ["נובמבר עד פברואר נעימים יותר להליכה בין המקדשים.", "במרץ עד מאי חם מאוד. מיוני עד אוקטובר יורד גשם, בעיקר אחר הצהריים."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים ברכב או ברכבת לאיותאיה."], ["מבנגקוק", "כשעה וחצי ברכב, או רכבת."], ["בעיר", "טוק טוק, אופניים או רכב עם נהג בין המקדשים."]],
    mustSee: [
      ["וואט מהאטאט", "המקדש שבו ראש בודהה מאבן לכוד בין שורשי עץ."],
      ["וואט פרה סי סאנפט", "שלוש צ׳די גדולות בשורה, שהיו חלק ממתחם הארמון המלכותי."],
      ["האי ההיסטורי", "לב העיר העתיקה, מוקף נהרות, ובו רוב המקדשים המרכזיים."],
      ["וואט צ׳איוואטנאראם", "מקדש על גדת הנהר, יפה במיוחד בשקיעה."],
      ["וואט לוקאיסוטה", "פסל בודהה שוכב גדול באוויר הפתוח."],
      ["ארמון באנג פה אין", "ארמון קיץ מלכותי עם גנים, דרומית לעיר."],
    ],
    families: [
      ["סיור באופניים", "מסלול שטוח בין המקדשים."],
      ["השוק הצף של איותאיה", "שוק עם אוכל ומופעים."],
    ],
    couples: [["שיט בנהר בשקיעה", "שיט סביב העיר העתיקה."]],
    dayTrips: [["בנגקוק", "כשעה וחצי נסיעה."]],
    food: ["רוטי סאי מאי, ממתק של חוטי סוכר בתוך בצק דק, הוא המאכל שמזוהה עם העיר.",
      "מקומות מומלצים במדריך מישלן (לא כשרים): Roti Sai Mai Abeedeen–Pranom Sangaroon לרוטי סאי מאי; Pa Lek Boat Noodles, מרק אטריות סירה כבר חמישה עשורים; Baan Ta Ko Rai, מנות של דגים ושרימפס מהנהר."],
    shop: ["שוק איותאיה הצף (Ayothaya Floating Market): שוק תיירותי עם דוכני אוכל ומזכרות על המים.", "בערב נפתח שוק לילה ליד מקדשי העיר העתיקה, בעיקר לאוכל רחוב."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בבנגקוק.",
    itinerary: [["בוקר", "וואט מהאטאט ווואט פרה סי סאנפט, באי ההיסטורי."], ["אחר הצהריים", "וואט צ׳איוואטנאראם על הנהר, וחזרה לבנגקוק."]],
    tips: ["למקדשים נכנסים בלבוש שמכסה כתפיים וברכיים.", "בצהריים חם מאוד, אז מתחילים מוקדם ולוקחים מים.", "ליד ראש הבודהה בעץ בוואט מהאטאט מצטלמים בכריעה, כך שהראש שלכם לא יהיה גבוה מראש הבודהה. זה כלל של כבוד, ושומרי האתר מקפידים עליו."],
  },
  sok: {
    tagline: "יער גשם ואגם מוקף צוקי גיר",
    intro: ["קאו סוק הוא פארק לאומי של יער גשם וצוקי גיר, בין קאו לאק לסוראט תאני. יש בו שני חלקים: הכפר והיער שליד הכניסה לפארק, ואגם צ׳או לאן.", "באגם שטים בסירה ארוכת זנב, ואפשר לישון בבתים צפים. נוח לשלב את קאו סוק במעבר בין חוף אנדמן לאיי המפרץ."],
    facts: [["כמה לילות", "2–3 לילות"], ["עונה מומלצת", "דצמבר עד אפריל"], ["עונת גשמים", "יוני עד אוקטובר"], ["איך מגיעים", "בכביש מקאו לאק, מפוקט או מסוראט תאני"]],
    when: ["דצמבר עד אפריל יבשים יותר.", "מיוני עד אוקטובר יורד הרבה גשם. היער ירוק והמפלים זורמים, וחלק מהמסלולים עלולים להיסגר."],
    getting: [["מישראל", "טסים לפוקט (יש טיסות ישירות) או לקראבי, וממשיכים ברכב לקאו סוק."], ["מקאו לאק", "כשעה עד שעה וחצי נסיעה."], ["מפוקט, מקראבי ומסוראט תאני", "שעתיים עד שלוש נסיעה, לפי נקודת היציאה."], ["בפארק", "לאגם צ׳או לאן נוסעים כשעה מהכפר, ומשם ממשיכים בסירה."]],
    mustSee: [
      ["אגם צ׳או לאן", "אגם גדול מוקף צוקי גיר שעולים מתוך המים. שטים בו בסירה ארוכת זנב."],
      ["יער קאו סוק", "יער גשם עתיק, עם שבילי הליכה, מפלים וקופים."],
      ["כפר קאו סוק", "כפר קטן ליד הכניסה לפארק, עם בתי הארחה, מסעדות וסוכנויות טיולים."],
      ["שיט קאנו בנהר סוק", "שיט שקט בנהר עם קופים וציפורים."],
    ],
    families: [
      ["שבילי הליכה בפארק", "שבילים קצרים מהכניסה לפארק."],
      ["אבובים בנהר", "שייט באבובים במים רגועים."],
    ],
    couples: [["לינה בבקתה צפה על האגם", "לילה על האגם, בשקט ועם זריחה מיוחדת."]],
    dayTrips: [["קאו לאק", "כשעה וחצי נסיעה לחוף."]],
    food: ["אוכלים בעיקר במסעדות של בתי ההארחה. בלינה באגם הארוחות כלולות בדרך כלל."],
    shop: ["בקאו סוק אין כמעט קניות, רק חנויות קטנות בכפר ליד הכניסה לפארק. כדאי להצטייד מראש בפוקט, בקראבי או בסוראט טאני."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בפוקט.",
    itinerary: [["יום 1", "הגעה לכפר קאו סוק, ושיט קאנו בנהר סוק."], ["יום 2", "יום באגם צ׳או לאן, עם אפשרות ללינה בבית צף."], ["יום 3", "מסלול הליכה ביער, והמשך המסלול."]],
    tips: ["בעונה הגשומה יש ביער עלוקות. גרביים ארוכים ונעליים סגורות עוזרים.", "בבתים הצפים התנאים בסיסיים, ובחלקם אין קליטה סלולרית."],
  },
  udo: {
    tagline: "עיר באיסאן וטיולי טבע וארכאולוגיה",
    intro: ["אודון תאני היא עיר גדולה באיסאן, צפון־מזרח תאילנד, שמעט תיירים מגיעים אליה.", "באים בעיקר בשביל אגם הלוטוס האדום, שפורח בחורף, האתר הארכאולוגי באן צ׳יאנג ופארק פו פראבאט."],
    facts: [["כמה לילות", "2–3 לילות"], ["עונה מומלצת", "דצמבר עד פברואר"], ["עונת גשמים", "יוני עד אוקטובר"], ["איך מגיעים", "טיסה או רכבת מבנגקוק"]],
    when: ["דצמבר עד פברואר היא העונה של אגם הלוטוס האדום, וגם מזג האוויר נעים.", "במרץ עד מאי חם מאוד, ומיוני עד אוקטובר יורד גשם."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים בטיסת פנים לאודון תאני."], ["מבנגקוק", "טיסת פנים של כשעה, או רכבת לילה."], ["באזור", "האתרים נמצאים מחוץ לעיר. נוח לשכור רכב עם נהג."]],
    mustSee: [
      ["באן צ׳יאנג", "אתר ארכאולוגי מתקופת הברונזה ואתר מורשת עולמית, עם מוזיאון וכלי חרס מעוטרים באדום."],
      [
        "אגם הלוטוס האדום",
        "אגם שמתכסה בפרחי לוטוס ורודים בחורף. שטים בו בסירה בשעות הבוקר.",
      ],
      ["נונג פראג׳אק", "אגם ופארק עירוני במרכז העיר, עם טיילת להליכה ולרכיבה על אופניים."],
      ["פארק פו פראבאט", "תצורות סלע מיוחדות ושרידי ציורי קיר עתיקים."],
    ],
    families: [["שוק הלילה", "שוק ערב עם אוכל רחוב."]],
    couples: [["שקיעה באגם נונג פראג׳אק", "טיילת סביב האגם בעיר."]],
    dayTrips: [
      ["נונג קאי ונהר המקונג", "כשעה נסיעה לגבול לאוס, עם טיילת על המקונג."],
      ["מקדש פו טוק", "מקדש על הר עם שבילי עץ מסביב לצוק, במחוז בואנג קאן. יום ארוך עם הרבה נסיעה."],
    ],
    food: ["האוכל של איסאן: סום טאם, לארב ואורז דביק. חריף, ואפשר לבקש פחות.",
      "מסעדות מומלצות במדריך מישלן (Bib Gourmand, לא כשרות): Samuay & Sons, תפריט טעימות של מטבח איסאני מודרני; Krua Khun Nid לאוכל מקומי."],
    shop: ["UD Town הוא מתחם קניות ואוכל פתוח במרכז העיר, ולידו Central Udon. בערב פועל שוק הלילה של אודון."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בבנגקוק.",
    itinerary: [["יום 1", "הגעה, ואחר הצהריים פארק נונג פראג׳אק."], ["יום 2", "אגם הלוטוס האדום מוקדם בבוקר, ואחריו באן צ׳יאנג."], ["יום 3", "פארק פו פראבאט, או נונג קאי ונהר המקונג."]],
    tips: ["הלוטוסים פתוחים בבוקר ונסגרים לקראת הצהריים, ולכן יוצאים מוקדם.", "העונה של אגם הלוטוס האדום היא דצמבר עד פברואר."],
  },
  ubo: {
    tagline: "מקדשים באיסאן ונופים לאורך המקונג",
    intro: ["אובון ראצ׳תאני נמצאת בקצה המזרחי של איסאן, קרוב לגבול לאוס ולנהר המקונג.", "בעיר יש מקדשים, ומחוצה לה פארק פה טאם עם ציורי סלע קדומים, המקדש הזוהר וואט סירינדהורן ותצורות הסלע של סם פאן בוק."],
    facts: [["כמה לילות", "2–4 לילות"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "מאי עד אוקטובר"], ["איך מגיעים", "טיסה או רכבת מבנגקוק"]],
    when: ["נובמבר עד פברואר נעימים לטיול.", "סם פאן בוק נחשף בעונה היבשה, כשמפלס המקונג נמוך. ביולי נערך בעיר פסטיבל הנרות."],
    getting: [["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים בטיסת פנים לאובון רצ׳תאני."], ["מבנגקוק", "טיסת פנים של כשעה, או רכבת לילה."], ["באזור", "פארק פה טאם וסם פאן בוק רחוקים מהעיר, כשעה וחצי עד שעתיים נסיעה. נוח עם נהג."]],
    mustSee: [
      ["וואט תונג סי מואנג", "מקדש במרכז העיר, עם ספריית עץ עתיקה שעומדת על כלונסאות בתוך בריכה."],
      ["פארק פה טאם", "צוק מעל המקונג, עם ציורי סלע פרהיסטוריים ותצפית אל לאוס."],
      ["מרכז אובון", "פארק תונג סי מואנג, מקדשים ושוק לילה."],
      ["וואט סירינדהורן", "מקדש שזוהר בלילה, על גבעה ליד גבול לאוס."],
      ["סם פאן בוק", "סלעים עם מאות בורות בנהר המקונג, שנחשפים בעונה היבשה."],
    ],
    families: [["פסטיבל הנרות", "בכל קיץ: תהלוכה של פסלי שעווה ענקיים בעיר."]],
    couples: [["שקיעה על נהר המון", "טיילת בעיר על הנהר."]],
    dayTrips: [["קונג צ׳יאם", "מפגש נהר המון והמקונג, עם שני צבעי מים."]],
    food: ["אוכל איסאני: עוף בגריל, סום טאם ואורז דביק. חריף, ואפשר לבקש פחות.",
      "מסעדות מומלצות במדריך מישלן (Bib Gourmand, לא כשרות): Som Tum Jinda לאוכל איסאני; View Mun, אוכל איסאני ליד נהר המון; Indochine, מסעדה וייטנאמית ותיקה ומוכרת בעיר."],
    shop: ["Central Ubon הוא הקניון הגדול בעיר. בשוקי העיר אפשר למצוא בדי משי וכותנה מאיסן."],
    kosher: "אין מסעדה כשרה ביעד. בדקו ברשימת הכשר את האפשרויות בבנגקוק.",
    itinerary: [["יום 1", "וואט תונג סי מואנג ומרכז העיר."], ["יום 2", "פארק פה טאם וקונג צ׳יאם, ובשקיעה וואט סירינדהורן."], ["יום 3", "סם פאן בוק."]],
    tips: ["בעונת הגשמים סם פאן בוק מכוסה מים. בדקו לפני שנוסעים.", "המרחקים בין האתרים גדולים. כדאי רכב עם נהג."],
  },
  sme: {
    tagline: "האי הקרוב לבנגקוק: חופים לבנים בלי טיסת פנים",
    intro: ["קו סמט הוא אי קטן במחוז ראיונג, כ־220 ק״מ דרומית־מזרחית לבנגקוק. מגיעים אליו ביבשה ובמעבורת קצרה, ולכן הוא מתאים לחופשה של כמה ימים בלי טיסת פנים.", "החופים נמצאים בצד המזרחי, זה אחרי זה: סאי קאו הגדול והעמוס, ודרומה ממנו מפרצים שקטים יותר. בצד המערבי יש מפרץ אחד, אאו פראו, עם ריזורטים ושקיעה."],
    facts: [["כמה לילות", "2–3 לילות"], ["עונה מומלצת", "נובמבר עד אפריל"], ["עונת גשמים", "מאי עד אוקטובר, וספטמבר לרוב הגשום ביותר"], ["איך מגיעים", "נסיעה לבאן פה ומעבורת, כ־3–4 שעות מבנגקוק"], ["דמי כניסה", "רוב האי הוא פארק לאומי. דמי כניסה לתיירים כ־200 באט למבוגר וכ־100 לילד"]],
    when: ["נובמבר עד אפריל: הים שקט והאי יבש יחסית לשאר תאילנד.", "מאי עד אוקטובר גשום יותר, וספטמבר הוא לרוב החודש הגשום ביותר. בסופי שבוע ובחגים תאילנדיים האי מתמלא בתושבי בנגקוק."],
    getting: [
      ["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים ביבשה לבאן פה."],
      ["מבנגקוק", "הסעה פרטית או אוטובוס מתחנת אקאמאי לבאן פה, כ־3 שעות, ואז מעבורת של 30–45 דקות למזח נא דאן או סירה מהירה ישירות לחוף."],
      ["מפטאיה", "כשעה וחצי נסיעה לבאן פה."],
      ["באי", "סונגטאו (טנדרים) בין החופים, או הליכה. אפשר לשכור קטנוע."],
    ],
    mustSee: [
      ["חוף סאי קאו", "החוף הארוך והמרכזי, עם מסעדות על החול ומופעי אש בערב."],
      ["מפרץ וונג דואן", "מפרץ בצורת חצי סהר עם ריזורטים ומסעדות, רגוע יותר מסאי קאו."],
      ["אאו פראו", "המפרץ היחיד בצד המערבי. ריזורטים טובים ושקיעה אל הים."],
      ["אאו פאי ואאו פוטסה", "חופים קטנים ושקטים ממש דרומית לסאי קאו."],
      ["אאו וואי", "מפרץ שקט בדרום האי, למי שרוצה להתרחק מהכול."],
    ],
    families: [
      ["יום חוף בוונג דואן", "מים רדודים ומסעדות על החוף."],
      ["שייט סביב האי", "סירות לונגטייל ושנורקל קצר."],
    ],
    couples: [
      ["שקיעה באאו פראו", "המקום היחיד באי שבו רואים את השמש שוקעת בים."],
      ["ארוחת ערב על החול", "בסאי קאו ובוונג דואן המסעדות מוציאות שולחנות לחוף."],
    ],
    dayTrips: [
      ["ראיונג", "העיר שממול, עם שוק ומסעדות דגים."],
      ["פטאיה", "כשעה וחצי נסיעה מבאן פה."],
    ],
    food: ["מסעדות דגים ופירות ים על החופים הגדולים, ודוכני אוכל בכפר נא דאן ליד המזח."],
    shop: ["ליד מזח נא דאן יש חנויות קטנות, מינימרקטים ודוכני מזכרות. לקניות של ממש נוסעים לראיונג או לפטאיה."],
    kosher: "אין מסעדה כשרה בקו סמט. המקום הכשר הקרוב הוא בית חב״ד בפטאיה.",
    itinerary: [
      ["יום 1", "הגעה מבנגקוק, מעבורת וחוף סאי קאו."],
      ["יום 2", "בוקר בוונג דואן, אחר הצהריים ושקיעה באאו פראו."],
      ["יום 3", "שייט קצר סביב האי וחזרה ליבשת."],
    ],
    tips: ["האי קטן, אבל הדרכים בו משובשות. סונגטאו לחופים הדרומיים יקר יחסית, וכדאי לבחור מלון באזור שרוצים לבלות בו.", "בסופי שבוע ארוכים בתאילנד המלונות מתמלאים ומתייקרים. באמצע השבוע האי שקט בהרבה."],
  },
  kud: {
    tagline: "האי השקט בקצה המזרחי: חופים ריקים, מים צלולים ובלי חיי לילה",
    intro: ["קו קוד (קו קוט) הוא האי הרביעי בגודלו בתאילנד, אבל אחד הפחות מפותחים. הוא נמצא במחוז טראט, בקצה המזרחי של מפרץ תאילנד, קרוב לגבול עם קמבודיה.", "מגיעים אליו דרך טראט ומזח לאם סוק, ולכן הוא דורש יום נסיעה לכל כיוון. בתמורה מקבלים חופים כמעט ריקים, מים צלולים וריזורטים קטנים בתוך הירוק."],
    facts: [["כמה לילות", "3–5 לילות"], ["עונה מומלצת", "נובמבר עד אפריל"], ["עונת גשמים", "מאי עד אוקטובר"], ["איך מגיעים", "טיסה לטראט, נסיעה למזח לאם סוק, ומעבורת של כשעה עד שעה וחצי"], ["שימו לב", "בעונת הגשמים חלק מהריזורטים והסירות לא פועלים"]],
    when: ["נובמבר עד אפריל: הים שקט ורוב הריזורטים פתוחים.", "מאי עד אוקטובר: גשום וסוער יותר. חלק מהריזורטים נסגרים ולוח הסירות מצטמצם. בודקים מראש שהמלון והסירה פועלים."],
    getting: [
      ["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים בטיסת פנים לטראט."],
      ["מבנגקוק", "בנגקוק איירווייז טסה מסוברנבומי לטראט (כשעה). מנמל התעופה נוסעים כ־45–60 דקות למזח לאם סוק, ומשם קטמרן או סירה מהירה לאי. אפשר גם בהסעה פרטית ישירות מבנגקוק למזח, כ־5 שעות."],
      ["מקו צ׳אנג", "יש סירות בין האיים בעונה, דרך קו מאק."],
      ["באי", "אין תחבורה ציבורית. הריזורטים מסדרים הסעות, ואפשר לשכור קטנוע. הדרכים הרריות."],
    ],
    mustSee: [
      ["חוף קלונג צ׳או", "החוף המרכזי והיפה באי, עם נהר קטן ומנגרובים מאחוריו."],
      ["מפלי קלונג צ׳או", "מפל עם בריכה טבעית, הליכה קצרה מהחוף."],
      ["מפרץ באנג באו", "מפרץ קטן ומוגן עם מים צלולים ומזח עץ."],
      ["אאו נוי", "חוף קטן ושקט בצפון־מערב האי."],
      ["אאו סלאד", "כפר דייגים ומזח בצפון־מזרח האי, שאליו מגיעות חלק מהסירות."],
    ],
    families: [
      ["שנורקל מהחוף", "במפרצים המוגנים אפשר לשחות ולשנרקל ישירות מהחול."],
      ["קיאקים בנהר קלונג צ׳או", "שיט רגוע בין מנגרובים."],
    ],
    couples: [
      ["ריזורט על חוף פרטי", "רוב הריזורטים באי יושבים על חוף משלהם."],
      ["שקיעה בחוף המערבי", "החופים הראשיים פונים מערבה."],
    ],
    dayTrips: [
      ["קו מאק", "אי קטן ושטוח ליד קו קוד, בסירה."],
      ["קו צ׳אנג", "האי הגדול והמפותח יותר, בסירה דרך קו מאק."],
    ],
    food: ["המסעדות נמצאות בעיקר בריזורטים ובכפר קלונג צ׳או. באי אין רחוב מסעדות, ובערב הכול שקט."],
    shop: ["בקלונג צ׳או ובאאו סלאד יש מינימרקטים וחנויות קטנות. מצטיידים במה שצריך לפני העלייה לסירה."],
    kosher: "אין מסעדה כשרה בקו קוד. מביאים אוכל מבנגקוק.",
    itinerary: [
      ["יום 1", "טיסה לטראט, הסעה למזח וסירה לאי."],
      ["יום 2", "חוף קלונג צ׳או והליכה למפל."],
      ["יום 3", "באנג באו, אאו נוי ושנורקל."],
      ["יום 4", "יום מנוחה בריזורט וחזרה לבנגקוק למחרת."],
    ],
    tips: ["מתאמים את הטיסה עם לוח הסירות: הסירה האחרונה מלאם סוק יוצאת אחר הצהריים.", "יש מעט כספומטים באי. מגיעים עם מזומן.", "זה לא יעד לחיי לילה או לקניות. מי שמחפש אותם יעדיף קו צ׳אנג או קוסמוי."],
  },
  lip: {
    tagline: "האי הקטן בדרום הרחוק: חול לבן, שנורקל מהחוף ובלי מכוניות",
    intro: ["קו ליפה הוא אי קטן במחוז סאטון, בתוך הפארק הימי הלאומי טארוטאו, קרוב לגבול עם מלזיה. אין בו מכוניות, וחוצים אותו ברגל בכרבע שעה.", "הדרך אליו ארוכה: טיסה להאט יאי, נסיעה למזח פאק בארה וסירה מהירה. מי שמגיע מקבל חופים לבנים, מים צלולים ואיים ריקים מסביב."],
    facts: [["כמה לילות", "3–5 לילות"], ["עונה מומלצת", "נובמבר עד אפריל"], ["עונת גשמים", "מאי עד אוקטובר (עונת המונסון)"], ["איך מגיעים", "טיסה להאט יאי, נסיעה למזח פאק בארה וסירה מהירה של כשעה וחצי"], ["דמי כניסה", "דמי כניסה לפארק הלאומי, כ־200 באט"]],
    when: ["נובמבר עד אפריל: עונת השיא, הים שקט ויש כמה סירות ביום.", "מאי עד אוקטובר: עונת המונסון. מגיעים רק דרך פאק בארה, לרוב בסירה אחת ביום, וחלק מהעסקים סגורים."],
    getting: [
      ["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים בטיסת פנים להאט יאי, כשעה וחצי."],
      ["מהאט יאי", "מיניוואן או הסעה פרטית למזח פאק בארה, כשעה וחצי–שעתיים, ואז סירה מהירה של כשעה וחצי (עד שעתיים וחצי בסירות שעוצרות בטארוטאו). הסירות האחרונות יוצאות בצהריים המוקדמים, ולכן נוחתים בהאט יאי בבוקר."],
      ["מקו לנטה, קראבי ופוקט", "בעונה יש סירות ישירות בין האיים."],
      ["באי", "הכול ברגל, או מונית־קטנוע עם עגלה."],
    ],
    mustSee: [
      ["חוף סאנרייז", "החוף הארוך בצד המזרחי, עם מים צלולים ושנורקל קרוב לחוף."],
      ["חוף פטאיה", "החוף המרכזי, שאליו מגיעות הסירות. מסעדות, ברים ולונגטיילים."],
      ["רחוב ההליכה", "הרחוב שמחבר בין פטאיה לסאנרייז: מסעדות, חנויות וסוכנויות טיולים."],
      ["חוף סאנסט", "חוף קטן ושקט בצד המערבי, לשקיעה."],
      ["איי אדאנג וראווי", "האיים הגדולים ממול, בפארק הלאומי. חופים ריקים ושנורקל."],
      ["קו הין נגאם", "אי של חלוקי נחל שחורים, בשייט מהאי."],
    ],
    families: [
      ["שנורקל מהחוף", "בסאנרייז רואים דגים כמה מטרים מהחול."],
      ["שייט לונגטייל לאיים", "חצי יום או יום עם עצירות שנורקל."],
    ],
    couples: [
      ["שקיעה בחוף סאנסט", "חוף קטן שפונה מערבה."],
      ["ריזורט על סאנרייז", "חוף ארוך ושקט יותר מפטאיה."],
    ],
    dayTrips: [
      ["טארוטאו", "האי הגדול של הפארק הלאומי, עם חופים ושבילים."],
      ["לנגקאווי (מלזיה)", "בעונה יש מעבורת ישירה. דורש מעבר גבול עם דרכון."],
    ],
    food: ["מסעדות דגים ופירות ים ברחוב ההליכה ועל חוף פטאיה. בערב יש דוכני גריל על הרחוב."],
    shop: ["ברחוב ההליכה יש חנויות בגדי ים, מינימרקטים וסוכנויות. אין קניונים. מגיעים עם מזומן, יש מעט כספומטים."],
    kosher: "אין מסעדה כשרה בקו ליפה. מביאים אוכל מבנגקוק או מהאט יאי.",
    itinerary: [
      ["יום 1", "טיסת בוקר להאט יאי, הסעה לפאק בארה וסירה לאי."],
      ["יום 2", "חוף סאנרייז ושנורקל מהחוף."],
      ["יום 3", "שייט לונגטייל לאדאנג, ראווי וקו הין נגאם."],
      ["יום 4", "חוף סאנסט ורחוב ההליכה בערב."],
      ["יום 5", "סירת בוקר לפאק בארה וטיסה מהאט יאי."],
    ],
    tips: ["מתכננים את הטיסה להאט יאי לבוקר: מי שנוחת אחר הצהריים ישן לילה ביבשת.", "בעונת השיא מזמינים סירות ומלונות מראש. האי קטן ומתמלא.", "זה פארק לאומי: לא נוגעים באלמוגים ולא מאכילים דגים."],
  },
  yao: {
    tagline: "האי השקט במפרץ פאנג נגה: אופניים, כפרי דייגים וצוקים מהחלון",
    intro: ["קו יאו נוי נמצא באמצע מפרץ פאנג נגה, בין פוקט לקראבי. הוא אי קטן וכפרי, עם שדות אורז, מטעי גומי וכפרים של דייגים, ורוב התושבים בו מוסלמים.", "חצי שעה בסירה מפוקט, והאווירה אחרת לגמרי: שקט, אופניים על כבישים ריקים, וריזורטים קטנים עם נוף לצוקי הגיר של המפרץ."],
    facts: [["כמה לילות", "2–4 לילות"], ["עונה מומלצת", "נובמבר עד אפריל"], ["עונת גשמים", "מאי עד אוקטובר"], ["איך מגיעים", "סירה מהירה ממזח באנג רונג בפוקט, כחצי שעה"], ["אופי האי", "קהילה מוסלמית שקטה. מתלבשים בצניעות מחוץ לריזורט, ובכפרים אין אלכוהול"]],
    when: ["נובמבר עד אפריל: ים שקט ושיט נוח לאיים.", "מאי עד אוקטובר: גשום יותר, אבל המפרץ מוגן יחסית וסירות מפוקט ממשיכות לפעול."],
    getting: [
      ["מישראל", "טסים לפוקט (יש טיסות ישירות) וממשיכים למזח באנג רונג."],
      ["מנמל התעופה של פוקט", "כ־25 דקות נסיעה למזח באנג רונג בצפון־מזרח האי, ומשם סירה מהירה של כחצי שעה למזח מאנו בקו יאו נוי. יש כמה יציאות ביום, עד אחר הצהריים."],
      ["מקראבי", "סירות מהירות מנופרט תארה (ליד אאו נאנג) או ממזח תא לן."],
      ["באי", "אופניים, קטנוע או מונית־טנדר. המרחקים קטנים."],
    ],
    mustSee: [
      ["טיול אופניים באי", "כבישים שקטים בין שדות אורז, מטעי גומי וכפרים."],
      ["חוף פאסאי", "חוף שקט בצד המזרחי עם נוף לאיי המפרץ."],
      ["שייט לאיי הונג", "לגונות וצוקי גיר במפרץ פאנג נגה, קרוב מאוד לאי."],
      ["כפר הדייגים ומזח מאנו", "המזח הראשי, עם סירות לונגטייל ושוק קטן."],
      ["קו יאו יאי", "האי הגדול השכן, עם חופים ארוכים וריזורטים גדולים יותר."],
    ],
    families: [
      ["קיאקים בין המנגרובים", "מים שקטים בצד המזרחי."],
      ["יום בחוף פאסאי", "חוף רגוע עם מסעדות פשוטות."],
    ],
    couples: [
      ["ריזורט עם נוף למפרץ", "הריזורטים בצד המזרחי פונים לצוקי המפרץ."],
      ["שייט לונגטייל פרטי", "איי הונג או מפרץ פאנג נגה בשקיעה."],
    ],
    dayTrips: [
      ["מפרץ פאנג נגה ואי ג׳יימס בונד", "שייט בין צוקי הגיר."],
      ["פוקט", "חצי שעה בסירה למזח באנג רונג."],
      ["קראבי ואאו נאנג", "סירה מהירה של כ־45 דקות."],
    ],
    food: ["מסעדות קטנות של דגים ואוכל תאילנדי־מוסלמי בכפרים ובחוף פאסאי. ברוב הכפר אין אלכוהול, ובריזורטים יש."],
    shop: ["ליד מזח מאנו ובכפר יש מינימרקטים וחנויות קטנות. אין קניונים. מי שצריך משהו מיוחד קונה בפוקט."],
    kosher: "אין מסעדה כשרה בקו יאו נוי. המקומות הכשרים הקרובים נמצאים בפוקט.",
    itinerary: [
      ["יום 1", "הגעה מפוקט בסירה ומנוחה בחוף פאסאי."],
      ["יום 2", "טיול אופניים בבוקר ושייט לאיי הונג אחר הצהריים."],
      ["יום 3", "שייט במפרץ פאנג נגה או יום מנוחה בריזורט."],
    ],
    tips: ["מתאימים את הטיסה ללוח הסירות: הסירה האחרונה מבאנג רונג יוצאת אחר הצהריים.", "מחוץ לריזורט מתלבשים בצניעות. זו קהילה מוסלמית מסורתית.", "בשפל הים נסוג רחוק בצד המזרחי. בודקים שעות גאות לפני שמתכננים שחייה."],
  },
  skt: {
    tagline: "בירת הממלכה הראשונה: מקדשים עתיקים, בריכות לוטוס ואופניים",
    intro: ["סוקוטאי הייתה בירת הממלכה התאילנדית הראשונה במאה ה־13, והפארק ההיסטורי שלה הוא אתר מורשת עולמית של אונסק״ו. שרידי המקדשים, פסלי הבודהה ובריכות הלוטוס פזורים בשטח ירוק ושטוח, ומטיילים בו באופניים.", "העיר החדשה נמצאת כ־12 ק״מ מהפארק. מי שרוצה לקום מוקדם ולהיות בין החורבות לפני החום, ישן ליד העיר העתיקה."],
    facts: [["כמה לילות", "2–3 לילות"], ["עונה מומלצת", "נובמבר עד פברואר"], ["עונת גשמים", "מאי עד אוקטובר"], ["איך מגיעים", "טיסת פנים מבנגקוק לסוקוטאי, כשעה ורבע"], ["האירוע הגדול", "פסטיבל לוי קראתונג בנובמבר, עם מופע אור ותצוגת זיקוקים בפארק"]],
    when: ["נובמבר עד פברואר: קריר ויבש יחסית, הזמן הנוח לרכוב בין המקדשים.", "מרץ ואפריל חמים מאוד. מאי עד אוקטובר גשום יותר, אבל הפארק ירוק ושקט. בכל עונה כדאי להגיע לפארק מוקדם בבוקר."],
    getting: [
      ["מישראל", "טסים לבנגקוק (יש טיסות ישירות) וממשיכים בטיסת פנים."],
      ["מבנגקוק", "בנגקוק איירווייז טסה מסוברנבומי לסוקוטאי כמה פעמים ביום, כשעה ורבע. נמל התעופה נמצא כ־35–40 ק״מ מהעיר ומהפארק, ויש הסעות. אפשר גם לטוס לפיטסאנולוק ולהמשיך כשעה בכביש, או באוטובוס מבנגקוק, כ־6–7 שעות."],
      ["מצ׳יאנג מאי", "כ־4–5 שעות בכביש. משלב יפה בין בנגקוק לצפון."],
      ["במקום", "אופניים בתוך הפארק, וסונגטאו או טוק־טוק בין העיר החדשה לעיר העתיקה."],
    ],
    mustSee: [
      ["הפארק ההיסטורי של סוקוטאי", "האזור המרכזי המוקף חומה, עם עשרות מקדשים ובריכות. שוכרים אופניים בכניסה."],
      ["ואט מהאטאט", "המקדש הגדול והחשוב במרכז הפארק, עם פסלי בודהה ושרידי צ׳דיות."],
      ["ואט סי צ׳ום", "פסל בודהה יושב בגובה כ־15 מטר, שמציץ מבעד לפתח צר במבנה."],
      ["ואט סה סי", "מקדש קטן על אי בתוך בריכה, יפה במיוחד בבוקר."],
      ["המוזיאון הלאומי ראמקאמהנג", "ממצאים מתקופת סוקוטאי, ליד הכניסה לפארק."],
      ["הפארק ההיסטורי סי סאטצ׳אנאלאי", "עיר עתיקה נוספת מאותה תקופה, כ־55 ק״מ צפונה, שקטה ופחות מתוירת."],
    ],
    families: [
      ["אופניים בפארק", "שטוח, מוצל ובטוח לרכיבה עם ילדים."],
      ["מופע האור והקול", "בעונה ובפסטיבלים יש מופעי תאורה בין החורבות."],
    ],
    couples: [
      ["זריחה בוואט מהאטאט", "הפארק נפתח מוקדם, והאור הראשון על הבריכות יפה."],
      ["ריזורט ליד העיר העתיקה", "כמה ריזורטים קטנים יושבים בין שדות האורז ליד הפארק."],
    ],
    dayTrips: [
      ["סי סאטצ׳אנאלאי", "כשעה נסיעה. אפשר לשלב עם כפר הקדרים באן קו נוי."],
      ["פיטסאנולוק", "העיר הגדולה הקרובה, עם מקדש ואט יאי ובודהה הצ׳ינאראט המפורסם."],
    ],
    food: ["המנה המקומית היא נודלס סוקוטאי (מרק אטריות עם שעועית ירוקה ובוטנים). מסעדות בעיר החדשה וליד הכניסה לפארק, ושוק לילה קטן בעיר החדשה."],
    shop: ["ליד הכניסה לפארק יש דוכני מזכרות וקרמיקה בסגנון סאנגקאלוק, הקרמיקה העתיקה של סוקוטאי. בעיר החדשה יש שוק ומינימרקטים."],
    kosher: "אין מסעדה כשרה בסוקוטאי. מביאים אוכל מבנגקוק או מצ׳יאנג מאי.",
    itinerary: [
      ["יום 1", "טיסה לסוקוטאי, והאזור המרכזי של הפארק אחר הצהריים."],
      ["יום 2", "בוקר בוואט סי צ׳ום ובאזורים הצפוניים של הפארק, ומוזיאון בצהריים."],
      ["יום 3", "טיול יום לסי סאטצ׳אנאלאי, והמשך לצ׳יאנג מאי או חזרה לבנגקוק."],
    ],
    tips: ["מגיעים לפארק בפתיחה. בעשר בבוקר כבר חם מאוד, ובצהריים כדאי לנוח.", "הפארק מחולק לאזורים עם כרטיס נפרד לכל אזור. האזור המרכזי הוא החשוב.", "בלוי קראתונג (נובמבר) המלונות מתמלאים חודשים מראש."],
  },
};

/* תמונות האטרקציות לפי יעד, סעיף ושם הכרטיס. */
const GUIDE_PHOTOS = {
  "bkk": {
    "mustSee": {
      "הארמון המלכותי ומקדש הבודהה מאמרלד": {
        "path": "images/guides/bangkok/grand-palace.jpg",
        "height": 725,
        "artist": "Basile Morin",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%81%E0%B8%81%E0%B9%89%E0%B8%A7_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_-_Wat_Phra_Kaew,_Temple_of_Emerald_Buddha,_Bangkok,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "ואט פו": {
        "path": "images/guides/bangkok/wat-pho.jpg",
        "height": 1513,
        "artist": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Pho,_Bangkok,_Tailandia,_2013-08-22,_DD_07.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "ואט ארון": {
        "path": "images/guides/bangkok/wat-arun.jpg",
        "height": 750,
        "artist": "Clay Gilliland",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bangkok_along_the_Chao_Phraya_and_Wat_Arun_(15065231531).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "שוק צ׳טוצ׳ק": {
        "path": "images/guides/bangkok/chatuchak.jpg",
        "height": 750,
        "artist": "Jarcje at English Wikipedia",
        "license": "CC BY 2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Chatuchak_weekend_market_roofs.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5"
      },
      "קאו סאן רואד": {
        "path": "images/guides/bangkok/khao-san-road.jpg",
        "height": 666,
        "artist": "Photo: Marcin Konsek / Wikimedia Commons",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2016_Bangkok,_Dystrykt_Phra_Nakhon,_Ulica_Khaosan_(08).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "צ׳יינה טאון (יאוורט)": {
        "path": "images/guides/bangkok/yaowarat.jpg",
        "height": 558,
        "artist": "Photo: Marcin Konsek / Wikimedia Commons",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2016_Bangkok,_Dystrykt_Samphanthawong,_Ulica_Yaowarat_(05).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "אייקונסיאם ואסיאטיק": {
        "path": "images/guides/bangkok/iconsiam.jpg",
        "height": 667,
        "artist": "Kelvin Zyteng",
        "source": "https://unsplash.com/photos/iconsiam-skyscrapers-on-chao-phraya-river-YzRcev5dgpY",
        "license": "Unsplash",
        "licenseUrl": "https://unsplash.com/license"
      },
      "קניוני סיאם": {
        "path": "images/areas/bangkok/siam.jpg",
        "height": 800,
        "artist": "Supanut Arunoprayote",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Siam_Paragon_06.23.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "שוק פראטונם ופלטינום": {
        "path": "images/guides/bangkok/platinum.jpg",
        "height": 750,
        "artist": "coolinsights",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Platinum_Fashion_Mall_Pratunam.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "טרמינל 21": {
        "path": "images/guides/bangkok/terminal-21.jpg",
        "height": 750,
        "artist": "Chainwit.",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Terminal_21_Asok_Bangkok_20202021.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "קרב מואי תאי": {
        "path": "images/guides/bangkok/muay-thai.jpg",
        "height": 750,
        "artist": "BrokenSphere",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Muay_Thai_match_at_Rajadamnern_Stadium_2007-05-20_15.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      }
    },
    "dayTrips": {
      "איותאיה": {
        "path": "images/guides/bangkok/ayutthaya.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Chaiwatthanaram_2,_Ayutthaya,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "קנצ׳נבורי": {
        "path": "images/guides/kanchanaburi/river-kwai-bridge.jpg",
        "height": 679,
        "artist": "Krzysztof Golik",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:River_Kwai_bridge_(20).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "השוק הצף דאמנון סדואק ושוק הרכבת מאקלונג": {
        "path": "images/guides/bangkok/floating-market.jpg",
        "height": 666,
        "artist": "No(0)GoodNamesLeft",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:(02g)_Damnoen_Saduak_Floating_Market_(NgnL)-07580.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "families": {
      "פארק לומפיני": {
        "path": "images/guides/bangkok/lumpini.jpg",
        "height": 552,
        "artist": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Parque_Lumphini,_Bangkok,_Tailandia,_2013-08-22,_DD_01.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "SEA LIFE Bangkok": {
        "path": "images/guides/bangkok/sea-life.jpg",
        "height": 751,
        "artist": "กสิณธร ราชโอรส",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:SEA_LIFE_Bangkok_Ocean_World_in_2018_(18).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "דרים וורלד": {
        "path": "images/guides/bangkok/dream-world.jpg",
        "height": 750,
        "artist": "Thaweesak Churasri",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:%E0%B8%94%E0%B8%A3%E0%B8%B5%E0%B8%A1%E0%B9%80%E0%B8%A7%E0%B8%B4%E0%B8%A5%E0%B8%94%E0%B9%8C_Bangkok_Dream_World_-_panoramio_(4).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "ספארי וורלד": {
        "path": "images/guides/bangkok/safari-world-a.jpg",
        "height": 751,
        "artist": "กสิณธร ราชโอรส",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Safari_World_%28118%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "couples": {
      "בית ג׳ים תומפסון": {
        "path": "images/guides/bangkok/jim-thompson.jpg",
        "height": 666,
        "artist": "Don Ramey Logan",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Main_House_of_Jim_Thompson_photo_Don_Ramey_Logan.jpg"
      },
      "מהאנאקון סקיווק": {
        "path": "images/guides/bangkok/mahanakhon.jpg",
        "height": 1334,
        "artist": "Chainwit.",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mahanakhon_2019_Novembre.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "בר על גג": {
        "path": "images/guides/bangkok/rooftop-bar-a.jpg",
        "height": 667,
        "artist": "César García Pont",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:The_Dome_Bangkok.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "שיט ארוחת ערב בנהר": {
        "path": "images/guides/bangkok/dinner-cruise.jpg",
        "height": 667,
        "artist": "permanently scatterbrained",
        "license": "CC BY 2.0",
        "source": "https://www.flickr.com/photos/iamagenious/365652448/",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
      }
    }
  },
  "hkt": {
    "mustSee": {
      "מפרץ פאנג נגה": {
        "path": "images/guides/phuket/phang-nga.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Phang_Nga_Bay,_Karst_islands,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "הבודהה הגדול": {
        "path": "images/guides/phuket/big-buddha.jpg",
        "height": 665,
        "artist": "Subhrajyoti07",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:The_Big_Buddha,_Phuket.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "העיר העתיקה של פוקט": {
        "path": "images/guides/phuket/old-town.jpg",
        "height": 750,
        "artist": "Ryomaandres",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Phuket_Old_Town_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "ואט צ׳אלונג": {
        "path": "images/guides/phuket/wat-chalong.jpg",
        "height": 1606,
        "artist": "Edwin Lee derivative work: MrPanyGoff",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Grand_Pagoda_-_Wat_Chalong.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "איי פי פי": {
        "path": "images/guides/koh-phi-phi/viewpoint.jpg",
        "height": 750,
        "artist": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phi_Phi_viewpoint_(4463474673).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "פאטונג ובנגלה רואד": {
        "path": "images/guides/phuket/patong.jpg",
        "height": 750,
        "artist": "Arnaud-Victor Monteux",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Patong_Beach_Phuket_November_2012.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "קייפ פרומתפ": {
        "path": "images/guides/phuket/promthep.jpg",
        "height": 666,
        "artist": "Phuket@photographer.net",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Beautiful_Sunset_on_Promthep_Cape,_Phuket_island,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "קניון ג׳אנגסילון": {
        "path": "images/guides/phuket/jungceylon.jpg",
        "height": 667,
        "artist": "Karelj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Jungceylon_Patong_Thajsko_2018_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "טרקטורונים (ATV)": {
        "path": "images/guides/phuket/atv.jpg",
        "height": 667,
        "artist": "gstrosaker",
        "license": "CC BY-SA 2.0",
        "source": "https://www.flickr.com/photos/28477708@N04/5550553698/",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
      }
    },
    "dayTrips": {
      "איי פי פי ומפרץ מאיה": {
        "path": "images/guides/phuket/maya-bay.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Maya_Bay,_Koh_Phi_Phi,_Krabi,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "מפרץ פאנג נגה": {
        "path": "images/guides/phuket/phang-nga.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Phang_Nga_Bay,_Karst_islands,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "איי סימילן": {
        "path": "images/guides/khao-lak/similan.jpg",
        "height": 750,
        "artist": "by Electrostatico",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Similan_Islands_Beach.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "איי ראצ׳ה": {
        "path": "images/guides/phuket/racha-island.jpg",
        "height": 750,
        "artist": "ELPHUKET",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Racha_Yai_Island.jpg"
      }
    },
    "families": {
      "חופי קאטה וקארון": {
        "path": "images/guides/phuket/karon-aerial.jpg",
        "artist": "Vladyslav Dushenkovsky",
        "source": "https://www.pexels.com/photo/aerial-view-of-an-urban-area-near-the-sea-4159512/",
        "license": "Pexels",
        "licenseUrl": "https://www.pexels.com/license/",
        "height": 562
      }
    },
    "couples": {
      "שקיעה בקייפ פרומתפ או בבר על צוק": {
        "path": "images/guides/phuket/promthep.jpg",
        "height": 666,
        "artist": "Phuket@photographer.net",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Beautiful_Sunset_on_Promthep_Cape,_Phuket_island,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      }
    }
  },
  "sam": {
    "mustSee": {
      "הבודהה הגדול ומקדש פלאי לאם": {
        "path": "images/guides/koh-samui/big-buddha.jpg",
        "height": 666,
        "artist": "Golfer70",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Samui,_Big_Buddha_01.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "כפר הדייגים בבופוט": {
        "path": "images/guides/koh-samui/bophut.jpg",
        "height": 666,
        "artist": "Ruta Badina",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pier_in_Bophut_village_in_Ko_Samui.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "סלעי הין טה והין יאי": {
        "path": "images/guides/koh-samui/hin-ta-hin-yai.jpg",
        "height": 662,
        "artist": "Balou46",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:TH-ko-samui-hin-ta-hin-yai-03.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "מפלי נא מואנג": {
        "path": "images/guides/koh-samui/na-muang.jpg",
        "height": 1500,
        "artist": "yeowatzup",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Nam_Tok_Na_Muang,_Ko_Samui,_Thailand_(4570914278).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "חוף צ׳אוונג": {
        "path": "images/guides/koh-samui/chaweng.jpg",
        "height": 750,
        "artist": "User: (WT-shared) Wipkinger at wts wikivoyage",
        "license": "Public domain",
        "source": "https://commons.wikimedia.org/wiki/File:Chaweng_Beach_on_Ko_Samui.JPG",
        "licenseUrl": ""
      },
      "הגן הסודי של בודהה": {
        "path": "images/guides/koh-samui/secret-buddha-garden.jpg",
        "height": 750,
        "artist": "אברהם שוורץ",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Secret_Buddha_Garden.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "שמורת אנג טונג": {
        "path": "images/guides/koh-samui/ang-thong-viewpoint.jpg",
        "height": 667,
        "artist": "Badin Limapornvanich",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Layers_of_limestone_islands%2C_Ang_Thong_National_Marine_Park.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "קו טאו וקו ננג יואן": {
        "path": "images/guides/koh-samui/nang-yuan.jpg",
        "height": 750,
        "artist": "ferda",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Tao,_Koh_Nang_Yuan.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "קופנגן": {
        "path": "images/guides/koh-samui/bottle-beach.jpg",
        "height": 545,
        "artist": "Fabio Achilli from Milano, Italy",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phangan,_Bottle_Beach_(6217794395).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      }
    },
    "families": {
      "שמורת אנג טונג": {
        "path": "images/guides/koh-samui/ang-thong-viewpoint.jpg",
        "height": 667,
        "artist": "Badin Limapornvanich",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Layers_of_limestone_islands%2C_Ang_Thong_National_Marine_Park.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "חוף צ׳אוונג וחוף למאי": {
        "path": "images/guides/koh-samui/chaweng.jpg",
        "height": 750,
        "artist": "User: (WT-shared) Wipkinger at wts wikivoyage",
        "license": "Public domain",
        "source": "https://commons.wikimedia.org/wiki/File:Chaweng_Beach_on_Ko_Samui.JPG",
        "licenseUrl": ""
      }
    },
    "couples": {
      "שקיעה בליפה נוי": {
        "path": "images/areas/koh-samui/lipa-noi-beach.jpg",
        "height": 750,
        "artist": "Kim Carter",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Beach%2C_Lipa_Noi%2C_Koh_Samui%2C_Thailand_-_panoramio.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "ארוחת ערב בבופוט": {
        "path": "images/guides/koh-samui/bophut-pier-a.jpg",
        "height": 667,
        "artist": "Ruta Badina",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pier_in_Bophut_village_in_Ko_Samui.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    }
  },
  "kbi": {
    "mustSee": {
      "ריילי וחוף פרה נאנג": {
        "path": "images/guides/krabi/phra-nang-beach.jpg",
        "height": 667,
        "artist": "kallerna",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Phra_Nang_beach_46.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "שייט ארבעת האיים": {
        "path": "images/guides/krabi/poda.jpg",
        "height": 429,
        "artist": "kallerna",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Poda_14.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "מקדש מערת הנמר": {
        "path": "images/guides/krabi/tiger-cave.jpg",
        "height": 1519,
        "artist": "Stefan Fussan",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Krabi_-_Wat_Tham_Suea_-_0100.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "בריכת האמרלד והמעיינות החמים": {
        "path": "images/guides/krabi/emerald-pool.jpg",
        "height": 509,
        "artist": "Maksym Kozlenko",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Emerald_Pool_(Sa_Morakot).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "או נאנג": {
        "path": "images/guides/krabi/ao-nang.jpg",
        "height": 662,
        "artist": "kallerna",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ao_Nang_beach_5.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "שוק הלילה בעיר קראבי": {
        "path": "images/guides/krabi/walking-street.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Krabi_Walking_Street.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מקלט פילים": {
        "path": "images/guides/krabi/elephant-sanctuary.jpg",
        "height": 667,
        "artist": "Capt' Gorgeous",
        "license": "CC BY 2.0",
        "source": "https://www.flickr.com/photos/ben_salter/49096710382/",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
      }
    },
    "dayTrips": {
      "איי הונג": {
        "path": "images/guides/krabi/hong-island.jpg",
        "height": 728,
        "artist": "Wolfgang Holzem",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:1.Ko_Hong_Island_-_Andaman_Sea_-_Krabi_Province,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "איי פי פי": {
        "path": "images/guides/koh-phi-phi/viewpoint.jpg",
        "height": 750,
        "artist": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phi_Phi_viewpoint_(4463474673).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "קו לנטה": {
        "path": "images/guides/koh-lanta/old-town.jpg",
        "height": 1525,
        "artist": "Stefan Fussan",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Lanta_-_Lanta_Old_Town_-_0052.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "families": {
      "שייט ארבעת האיים": {
        "path": "images/guides/krabi/poda.jpg",
        "height": 429,
        "artist": "kallerna",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Poda_14.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "חוף נופארט תארה": {
        "path": "images/areas/krabi/nopparat-thara.jpg",
        "height": 564,
        "artist": "Marcin Konsek",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2016_Prowincja_Krabi%2C_Pla%C5%BCa_Nopparat_Thara_%2802%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "קיאקים במנגרובים": {
        "path": "images/guides/krabi/ao-thalane-b.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kayaking_in_Ao_Thalane_04.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "couples": {
      "איי הונג": {
        "path": "images/guides/krabi/hong-island.jpg",
        "height": 728,
        "artist": "Wolfgang Holzem",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:1.Ko_Hong_Island_-_Andaman_Sea_-_Krabi_Province,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "לינה בריילי": {
        "path": "images/guides/krabi/railay-beach.jpg",
        "height": 667,
        "artist": "Pratyush Joshi",
        "source": "https://unsplash.com/photos/a-beautiful-beach-scene-with-rock-formations-and-boats-P0I_K9GweNg",
        "license": "Unsplash",
        "licenseUrl": "https://unsplash.com/license"
      }
    }
  },
  "pha": {
    "mustSee": {
      "בוטל ביץ׳ (האד קואט)": {
        "path": "images/guides/koh-phangan/bottle-beach.jpg",
        "height": 545,
        "artist": "Fabio Achilli from Milano, Italy",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phangan,_Bottle_Beach_(6217794395).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "מפל טאן סדט": {
        "path": "images/guides/koh-phangan/than-sadet.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Than_Sadet_Waterfall_2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מסיבת הירח המלא בהאד רין": {
        "path": "images/areas/koh-phangan/haad-rin.jpg",
        "height": 750,
        "artist": "Fabio Achilli",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phangan%2C_Haad_Rin_Sunrise_Beach_%286218383888%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "מסיבת חצי הירח": {
        "path": "images/guides/koh-phangan/half-moon.jpg",
        "height": 667,
        "artist": "Deiz",
        "license": "CC BY 2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Halfmoondeiz.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5"
      },
      "קו מה": {
        "path": "images/guides/koh-phangan/ko-ma-c.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Ma_2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "שמורת אנג טונג": {
        "path": "images/guides/koh-phangan/ang-thong.jpg",
        "height": 745,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mu_Ko_Ang_Thong,_Panoramic_view,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "קו ננג יואן": {
        "path": "images/guides/koh-phangan/nang-yuan.jpg",
        "height": 750,
        "artist": "ferda",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Tao,_Koh_Nang_Yuan.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "קו טאו": {
        "path": "images/guides/koh-phangan/ao-leuk.jpg",
        "height": 750,
        "artist": "diego_cue",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ao_Leuk_beach_in_Ko_Tao_-_Thailand_-_panoramio.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "families": {
      "חופי הצפון": {
        "path": "images/guides/koh-phangan/bottle-beach.jpg",
        "height": 545,
        "artist": "Fabio Achilli from Milano, Italy",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phangan,_Bottle_Beach_(6217794395).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "חוף טונג נאי פאן": {
        "path": "images/areas/koh-phangan/thong-nai-pan.jpg",
        "height": 562,
        "artist": "Mmarkin",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BB%D0%B8%D0%B2_Thong_Nai_Pan.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "קו מה": {
        "path": "images/guides/koh-phangan/ko-ma-c.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Ma_2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "couples": {
      "שקיעה בחוף המערבי": {
        "path": "images/guides/koh-phangan/west-sunset-a.jpg",
        "height": 667,
        "artist": "Alexey Komarov",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sunset_over_Mangroves%2C_Ko_Pha_Ngan%2C_April%2C_2018.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "ריזורט בטונג נאי פאן": {
        "path": "images/areas/koh-phangan/thong-nai-pan.jpg",
        "height": 562,
        "artist": "Mmarkin",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BB%D0%B8%D0%B2_Thong_Nai_Pan.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "phi": {
    "mustSee": {
      "מפרץ מאיה": {
        "path": "images/guides/koh-phi-phi/maya-bay.jpg",
        "height": 616,
        "artist": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Playa_Maya,_Ko_Phi_Phi,_Tailandia,_2013-08-19,_DD_13.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "תצפית פי פי": {
        "path": "images/guides/koh-phi-phi/viewpoint.jpg",
        "height": 750,
        "artist": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phi_Phi_viewpoint_(4463474673).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "אי במבו": {
        "path": "images/guides/koh-phi-phi/bamboo-island.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Mai_Phai_and_Koh_Yung.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "חוף לו דאלום": {
        "path": "images/guides/koh-phi-phi/loh-dalum.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Loh_Dalum_Bay,_Ko_Phi_Phi_Don.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "פילה לגון": {
        "path": "images/guides/koh-phi-phi/pileh-lagoon.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pileh_Lagoon.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "אי במבו": {
        "path": "images/guides/koh-phi-phi/bamboo-island.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Mai_Phai_and_Koh_Yung.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "שייט סביב פי פי ליי": {
        "path": "images/guides/koh-phi-phi/maya-bay.jpg",
        "height": 616,
        "artist": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Playa_Maya,_Ko_Phi_Phi,_Tailandia,_2013-08-19,_DD_13.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "families": {
      "חוף הקופים": {
        "path": "images/guides/koh-phi-phi/monkey-bay.jpg",
        "height": 666,
        "artist": "Alexey Komarov",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Monkey_Beach_at_Phi_Phi_Don_Island_-_panoramio_(1).jpg"
      }
    },
    "couples": {
      "שקיעה בתצפית": {
        "path": "images/guides/koh-phi-phi/viewpoint.jpg",
        "height": 750,
        "artist": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phi_Phi_viewpoint_(4463474673).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "ריזורט בצפון האי": {
        "path": "images/guides/koh-phi-phi/laem-tong-2025-b.jpg",
        "height": 563,
        "artist": "Renek78",
        "license": "CC0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Phi_Phi_Don_in_early_2025_03.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    }
  },
  "cmi": {
    "mustSee": {
      "ואט פרה טאט דוי סוטפ": {
        "path": "images/guides/chiang-mai/doi-suthep.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chedi_of_Wat_Phra_That_Doi_Suthep_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מקדשי העיר העתיקה": {
        "path": "images/guides/chiang-mai/wat-chedi-luang.jpg",
        "height": 964,
        "artist": "Jakub Hałun",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:20171105_Wat_Chedi_Luang_Chiang_Mai_9897_DxO.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "בזאר הלילה": {
        "path": "images/guides/chiang-mai/night-bazaar.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chiang_Mai_Night_Bazaar_in_2018.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "דוי אינתנון": {
        "path": "images/guides/chiang-mai/doi-inthanon.jpg",
        "height": 564,
        "artist": "Fixst01",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Doi_Inthanon_National_Park_in_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "שוק וורורוט": {
        "path": "images/guides/chiang-mai/warorot.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Warorot_market_2.jpg"
      },
      "הכפר מאה קמפונג": {
        "path": "images/guides/chiang-mai/mae-kampong.jpg",
        "height": 667,
        "artist": "Zeuzcloud8",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B8%81%E0%B8%B3%E0%B8%9B%E0%B8%AD%E0%B8%87_%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "שוק הרחוב של יום ראשון": {
        "path": "images/guides/chiang-mai/sunday-walking-street.jpg",
        "height": 666,
        "artist": "LannaPhoto",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:ThaPaeWalkingStreet3.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מפל הדבק (בואה טונג)": {
        "path": "images/guides/chiang-mai/sticky-waterfall.jpg",
        "height": 1500,
        "artist": "Random username 083794703875938",
        "license": "CC0",
        "source": "https://commons.wikimedia.org/wiki/File:%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%AB%E0%B8%99%E0%B8%B6%E0%B9%88%E0%B8%87%E0%B9%80%E0%B8%AB%E0%B8%99%E0%B8%B5%E0%B8%A2%E0%B8%A7_%E0%B9%91_-_One_sticky_waterfall_1.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      "רפטינג במאה טנג": {
        "path": "images/guides/chiang-mai/mae-taeng-rafting-b.jpg",
        "height": 750,
        "artist": "Deror Avi",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chiang_Mai_Province_P1110496.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "dayTrips": {
      "דוי אינתנון": {
        "path": "images/guides/chiang-mai/doi-inthanon.jpg",
        "height": 564,
        "artist": "Fixst01",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Doi_Inthanon_National_Park_in_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "צ׳יאנג ראי": {
        "path": "images/guides/chiang-rai/white-temple.jpg",
        "height": 679,
        "artist": "JohnoPolo",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Rong_Khun_-_The_White_Temple_at_Chiang_Rai.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "פאי": {
        "path": "images/guides/pai/pai-canyon.jpg",
        "height": 562,
        "artist": "Sgroey",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pai_canyon_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "couples": {
      "בתי קפה בנימאן": {
        "path": "images/areas/chiang-mai/nimman.jpg",
        "height": 750,
        "artist": "F.Borromini",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:One_Nimman.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "שיעור בישול תאילנדי": {
        "path": "images/guides/chiang-mai/cooking-class-c.jpg",
        "height": 750,
        "artist": "Weldon Kennedy",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Thailand_2016_%28147_of_422%29_%2832365416965%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      }
    },
    "families": {
      "הספארי הלילי": {
        "path": "images/guides/chiang-mai/night-safari-a.jpg",
        "height": 667,
        "artist": "Chiang Mai Night Safari",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Night_Safari1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מקלט פילים אתי": {
        "path": "images/guides/chiang-mai/elephant-nature-park-a.jpg",
        "height": 562,
        "artist": "AngelB00709620",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mahout_and_elephants.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "pty": {
    "mustSee": {
      "מקדש האמת": {
        "path": "images/guides/pattaya/sanctuary-of-truth.jpg",
        "height": 666,
        "artist": "Rolf Heinrich, Köln",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sanctuary_of_Truth_2016-02-19-02.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "גן נונג נוץ׳": {
        "path": "images/guides/pattaya/nong-nooch.jpg",
        "height": 750,
        "artist": "Brenden Brain",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Nong_Nooch_Tropical_Botanical_Garden.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "קו לאן": {
        "path": "images/guides/koh-larn/tawaen.jpg",
        "height": 387,
        "artist": "Stefan Fussan",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tawaen_Beach,_Ko_Lan_0001.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "השוק הצף של ארבעת האזורים": {
        "path": "images/guides/pattaya/floating-market.jpg",
        "height": 562,
        "artist": "Jonashtand",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:202307_Pattaya_Floating_Market_02.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "טרמינל 21 פטאיה": {
        "path": "images/guides/pattaya/terminal-21.jpg",
        "height": 750,
        "artist": "西安兵马俑",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Terminal_21_Pattaya_20190825_18.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "תצפית פטאיה": {
        "path": "images/guides/pattaya/viewpoint.jpg",
        "height": 750,
        "artist": "Sergey S. Dukachev",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pattaya_beach_from_view_point.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "פארק המים רמאיאנה": {
        "path": "images/guides/pattaya/ramayana.jpg",
        "height": 667,
        "artist": "Ramayana Water Park",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:RWP-Overview.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "ווקינג סטריט": {
        "path": "images/guides/pattaya/walking-street-c.jpg",
        "height": 750,
        "artist": "nakhon100",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Walking_Street%2C_Pattaya_%283662096253%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      }
    },
    "dayTrips": {
      "קו לאן": {
        "path": "images/guides/pattaya/koh-larn.jpg",
        "height": 700,
        "artist": "Roweromaniak",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wyspa_Ko_Lan_L1Q-9A.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "קו סמט": {
        "path": "images/guides/pattaya/samet-a.jpg",
        "height": 648,
        "artist": "Bjørn Erik Pedersen",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Beach_Sea_Breeze_Koh_Samet.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "families": {
      "Art in Paradise": {
        "path": "images/guides/pattaya/art-in-paradise.jpg",
        "height": 695,
        "artist": "Art in Paradise Pattaya",
        "license": "באישור המוזיאון",
        "source": "",
        "licenseUrl": ""
      },
      "אנדרווטר וורלד פטאיה": {
        "path": "images/guides/pattaya/underwater-world.jpg",
        "height": 1628,
        "artist": "Aleksey Maramzin",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BA%D0%B5%D0%B0%D0%BD%D0%B0%D1%80%D0%B8%D1%83%D0%BC_%D0%BF%D0%BE%D0%B4%D0%B2%D0%BE%D0%B4%D0%BD%D1%8B%D0%B9_%D0%BC%D0%B8%D1%80_%D0%A2%D0%B0%D0%B9%D0%BB%D0%B0%D0%BD%D0%B4_%D0%9F%D0%B0%D1%82%D1%82%D0%B0%D0%B9%D1%8F_%D1%84%D0%BE%D1%82%D0%BE_18.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "גן החיות הפתוח קאו קיאו": {
        "path": "images/guides/pattaya/khao-kheow.jpg",
        "height": 665,
        "artist": "Dean Croshere",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:White_Tiger_%284323862577%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      }
    },
    "couples": {
      "שקיעה בפראטמנק": {
        "path": "images/areas/pattaya/pratumnak.jpg",
        "height": 666,
        "artist": "ICOLEF",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Colline_de_Khao_Phra_Tamnak%2C_Pattaya_%282016%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "lak": {
    "mustSee": {
      "איי סימילן": {
        "path": "images/guides/khao-lak/similan.jpg",
        "height": 750,
        "artist": "by Electrostatico",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Similan_Islands_Beach.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "אנדרטת הצונאמי וסירת המשטרה 813": {
        "path": "images/guides/khao-lak/police-boat.jpg",
        "height": 562,
        "artist": "Sgroey",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Lak_Police_Boat_813_Monument.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "קאו סוק": {
        "path": "images/guides/khao-lak/khao-sok.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Sok,_Cheow_Lan_Lake,_Surat_Thani,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "איי סימילן": {
        "path": "images/guides/khao-lak/similan.jpg",
        "height": 750,
        "artist": "by Electrostatico",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Similan_Islands_Beach.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "מפרץ פאנג נגה": {
        "path": "images/guides/phuket/phang-nga.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Phang_Nga_Bay,_Karst_islands,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      }
    },
    "families": {
      "חופי קוק קאק ובאנג ניאנג": {
        "path": "images/areas/khao-lak/bang-niang.jpg",
        "height": 750,
        "artist": "Bjoertvedt",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:KhaoLak05.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "הפארק הלאומי קאו לאק–לאם רו": {
        "path": "images/guides/khao-lak/lam-ru-park.jpg",
        "height": 667,
        "artist": "Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Lak-Lam_Ru_National_Park%2C_Rainforest%2C_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      }
    },
    "couples": {
      "ריזורט בפקרנג": {
        "path": "images/areas/khao-lak/pakarang.jpg",
        "height": 562,
        "artist": "WizardofWisdom",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pakarang_Beach.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "שקיעה על החוף": {
        "path": "images/guides/khao-lak/beach-sunset-b.jpg",
        "height": 750,
        "artist": "Pedro Krtička",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sunset_-_panoramio_%28154%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      }
    }
  },
  "lan": {
    "mustSee": {
      "לנטה העתיקה": {
        "path": "images/guides/koh-lanta/old-town.jpg",
        "height": 1525,
        "artist": "Stefan Fussan",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Lanta_-_Lanta_Old_Town_-_0052.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "סלאדן": {
        "path": "images/guides/koh-lanta/saladan.jpg",
        "height": 638,
        "artist": "No machine-readable author provided. Neitram assumed (based on copyright claims).",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Thailand_koh_lanta_ban_saladan.jpg",
        "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
      },
      "פראה אה": {
        "path": "images/guides/koh-lanta/phra-ae.jpg",
        "height": 664,
        "artist": "Владимир Е",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Long_Beach_-_Had_Phra_Ae_-_panoramio.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "חוף קאנטיאנג": {
        "path": "images/areas/koh-lanta/kantiang-pano.jpg",
        "height": 562,
        "artist": "Lamacchiacosta",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kan_tiang_beach_panorama.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "הפארק הלאומי מו קו לנטה": {
        "path": "images/guides/koh-lanta/mu-ko-lanta-np-b.jpg",
        "height": 667,
        "artist": "Krzysztof Golik",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mu_Ko_Lanta_NP_%2841%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "קו פי פי": {
        "path": "images/guides/koh-phi-phi/viewpoint.jpg",
        "height": 750,
        "artist": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Phi_Phi_viewpoint_(4463474673).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "קו רוק": {
        "path": "images/guides/koh-lanta/ko-rok-b.jpg",
        "height": 750,
        "artist": "Dronepicr",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Beach_Koh_Rok_Yai_Thailand_Strand_%28125164891%29.jpeg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "שייט ארבעת האיים": {
        "path": "images/guides/koh-lanta/koh-kradan.jpg",
        "height": 667,
        "artist": "Marcin Konsek",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2016_Prowincja_Trang,_Ko_Kradan_(02).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "families": {
      "חוף פראה אה (לונג ביץ׳)": {
        "path": "images/guides/koh-lanta/phra-ae.jpg",
        "height": 664,
        "artist": "Владимир Е",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Long_Beach_-_Had_Phra_Ae_-_panoramio.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "חוף קלונג דאו": {
        "path": "images/areas/koh-lanta/klong-dao-a.jpg",
        "height": 561,
        "artist": "Vaclav Zrno",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Lanta_Island_resort_-_panoramio.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      }
    },
    "couples": {
      "שקיעה בחוף קאנטיאנג": {
        "path": "images/areas/koh-lanta/kantiang-pano.jpg",
        "height": 562,
        "artist": "Lamacchiacosta",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kan_tiang_beach_panorama.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "tao": {
    "mustSee": {
      "מפרץ או לוק": {
        "path": "images/guides/koh-tao/ao-leuk.jpg",
        "height": 750,
        "artist": "diego_cue",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ao_Leuk_beach_in_Ko_Tao_-_Thailand_-_panoramio.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "סאירי": {
        "path": "images/guides/koh-tao/sairee.jpg",
        "height": 666,
        "artist": "User: (WT-shared) Whatsinaname at wts wikivoyage",
        "license": "Public domain",
        "source": "https://commons.wikimedia.org/wiki/File:Koh_Tao_Sairee_Beach.jpg",
        "licenseUrl": ""
      },
      "מאה האד": {
        "path": "images/guides/koh-tao/mae-haad.jpg",
        "height": 562,
        "artist": "Fabio Achilli from Milano, Italy",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mae_Haad_Bay,_Koh_Tao_(48109233033).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "קו ננג יואן": {
        "path": "images/guides/koh-tao/nang-yuan.jpg",
        "height": 750,
        "artist": "ferda",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Tao,_Koh_Nang_Yuan.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "תצפית ג׳ון סוואן": {
        "path": "images/guides/koh-tao/john-suwan-a.jpg",
        "height": 667,
        "artist": "kallerna",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:John-Suwan_Viewpoint_Ko_Tao_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "צלילה": {
        "path": "images/guides/koh-tao/diving-a.jpg",
        "height": 750,
        "artist": "Roma Neus",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Underwater%2C_Ko_Tao_2015%2C_febr._-_panoramio.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      }
    },
    "dayTrips": {
      "שייט סביב האי": {
        "path": "images/guides/koh-tao/nang-yuan.jpg",
        "height": 750,
        "artist": "ferda",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ko_Tao,_Koh_Nang_Yuan.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      }
    },
    "families": {
      "שארק ביי": {
        "path": "images/guides/koh-tao/shark-bay-reef.jpg",
        "artist": "Adrien Tanic",
        "source": "https://unsplash.com/photos/school-of-yellow-fish-over-reef-T6To_v5JQPQ",
        "license": "Unsplash",
        "licenseUrl": "https://unsplash.com/license",
        "height": 875
      },
      "שנורקל במפרץ טנוטה": {
        "path": "images/guides/koh-tao/tanote-bay-b.jpg",
        "height": 562,
        "artist": "Fabio Achilli",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tanote_Bay%2C_Koh_Tao_%2848113984101%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      }
    }
  },
  "cha": {
    "mustSee": {
      "מפל קלונג פלו": {
        "path": "images/guides/koh-chang/khlong-phlu.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Klong_Plu_Waterfall,_Ko_Chang,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "באנג באו": {
        "path": "images/guides/koh-chang/bang-bao.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bang_Bao_Pier,_Ko_Chang,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "לונלי ביץ׳": {
        "path": "images/areas/koh-chang/lonely-b.jpg",
        "height": 750,
        "artist": "Minnullins",
        "license": "CC0",
        "source": "https://commons.wikimedia.org/wiki/File:Lonely.JPG",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      "ווייט סנד ביץ׳": {
        "path": "images/guides/koh-chang/white-sand-dusk-c.jpg",
        "height": 750,
        "artist": "Slyronit",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Dusk_at_White_Sand_Beach%2C_Koh_Chang_3.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "שייט שנורקל לאיים בדרום": {
        "path": "images/guides/koh-chang/koh-rang.jpg",
        "height": 667,
        "artist": "kallerna",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Small_island_next_to_Ko_Rang.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "families": {
      "חוף קלונג פראו": {
        "path": "images/areas/koh-chang/klong-prao.jpg",
        "height": 666,
        "artist": "Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Klong_Prao_Beach%2C_west_coast_of_Ko_Chang_Island%2C_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "קיאקים במנגרובים": {
        "path": "images/guides/koh-chang/mangrove.jpg",
        "height": 667,
        "artist": "MintJazzMania",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:ID_1045_Salakpetch_Mangrove_Forest,_Mu_Ko_Chang_National_Park,_%E0%B8%AD%E0%B8%8A.%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%8A%E0%B9%89%E0%B8%B2%E0%B8%87_YMD_20200213_172218.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "couples": {
      "ריזורט בקאי באה": {
        "path": "images/areas/koh-chang/kai-bae.jpg",
        "height": 636,
        "artist": "kallerna",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kai_Bae_viewpoint.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "שקיעה בווייט סנד ביץ׳": {
        "path": "images/guides/koh-chang/white-sand-dusk-c.jpg",
        "height": 750,
        "artist": "Slyronit",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Dusk_at_White_Sand_Beach%2C_Koh_Chang_3.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "cri": {
    "mustSee": {
      "המקדש הלבן": {
        "path": "images/guides/chiang-rai/white-temple-sun.jpg",
        "height": 1499,
        "artist": "Ahmet Yüksek",
        "source": "https://www.pexels.com/photo/exquisite-white-temple-in-chiang-rai-thailand-37612560/",
        "license": "Pexels",
        "licenseUrl": "https://www.pexels.com/license/"
      },
      "מרכז העיר": {
        "path": "images/guides/chiang-rai/city.jpg",
        "height": 1500,
        "artist": "© CEphoto, Uwe Aranas",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chiang-Rai_Thailand_Clock-Tower-00.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "המקדש הכחול": {
        "path": "images/guides/chiang-rai/blue-temple.jpg",
        "height": 750,
        "artist": "Chainwit.",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Rong_Suea_Ten_(Blue_Temple,_Chiang_Rai)_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_(October_2021)_-_img_01.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מגדל השעון": {
        "path": "images/guides/chiang-rai/city.jpg",
        "height": 1500,
        "artist": "© CEphoto, Uwe Aranas",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chiang-Rai_Thailand_Clock-Tower-00.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "ואט הואי פלה קאנג": {
        "path": "images/guides/chiang-rai/wat-huay-pla-kang.jpg",
        "height": 750,
        "artist": "Chainwit.",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Huay_Pla_Kang_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%A2%E0%B8%9B%E0%B8%A5%E0%B8%B2%E0%B8%81%E0%B8%B1%E0%B9%89%E0%B8%87_Chiang_Rai_%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2_13.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "הבית השחור (באן דאם)": {
        "path": "images/guides/chiang-rai/baan-dam.jpg",
        "height": 667,
        "artist": "Szwendam się",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Muzeum_Baan_Dam,_nazywane_%E2%80%9ECzarnym_Domem%E2%80%9D_w_Chiang_Rai,_Tajlandia.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "משולש הזהב": {
        "path": "images/areas/chiang-rai/golden-triangle.jpg",
        "height": 666,
        "artist": "Gerd Eichmann",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Golden_Triangle-Phra_Chiang_Saen_Si_Phaendin-06-gje.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מאה סאי": {
        "path": "images/guides/chiang-rai/mae-sai.jpg",
        "height": 667,
        "artist": "Supanut Arunoprayote",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mae_Sai_and_Tachilek_Border_Towns_20250118_%28III%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "דוי מאה סלונג": {
        "path": "images/guides/chiang-rai/mae-salong.jpg",
        "height": 639,
        "artist": "Takeaway",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2019_01_Martyrs%27_Memorial_Hall_of_the_KMT_Doi_Mae_Salong_02.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "families": {
      "פארק סינגהה": {
        "path": "images/guides/chiang-rai/singha-park.jpg",
        "height": 667,
        "artist": "Natthaphong Kaewruecha",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Singha_Park_International_Balloon_Fiesta_%28179502839%29.jpeg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "שוק הלילה": {
        "path": "images/guides/chiang-rai/night-bazaar.jpg",
        "height": 667,
        "artist": "Stefan Fussan",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chiang_Rai_-_Night_Bazaar_-_0001.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "couples": {
      "מטעי התה בהרים": {
        "path": "images/guides/chiang-rai/tea-plantations.jpg",
        "height": 1333,
        "artist": "Takeaway",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:2014_0601_Mae_Salong_tea_plantations.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    }
  },
  "hua": {
    "mustSee": {
      "קאו טאקיאב": {
        "path": "images/guides/hua-hin/khao-takiab.jpg",
        "height": 749,
        "artist": "Athikhun.suw",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Takiab_2018.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "תחנת הרכבת": {
        "path": "images/guides/hua-hin/railway.jpg",
        "height": 750,
        "artist": "Jr8825",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hua_Hin_railway_station_2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "שוק סיקדה": {
        "path": "images/guides/hua-hin/cicada-market.jpg",
        "height": 667,
        "artist": "Wutthichai Charoenburi",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Cicada_Hua_Hin_Night_Market.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "שוק הלילה של הואה הין": {
        "path": "images/guides/hua-hin/night-market.jpg",
        "height": 750,
        "artist": "Slyronit",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hua_Hin_Night_Market_01.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מרכז הואה הין": {
        "path": "images/guides/hua-hin/night-market.jpg",
        "height": 750,
        "artist": "Slyronit",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hua_Hin_Night_Market_01.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "ארמון מריגדאיוואן": {
        "path": "images/guides/hua-hin/mrigadayavan-a.jpg",
        "height": 668,
        "artist": "Joe deSousa",
        "license": "CC0",
        "source": "https://commons.wikimedia.org/wiki/File:Beach_pavilion_%2832405600710%29.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    },
    "dayTrips": {
      "מערת פראיה נקון": {
        "path": "images/guides/hua-hin/phraya-nakhon-b.jpg",
        "height": 667,
        "artist": "BerryJ",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:01-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%99%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B8%84%E0%B8%B9%E0%B8%AB%E0%B8%B2%E0%B8%84%E0%B8%A4%E0%B8%AB%E0%B8%B2%E0%B8%AA%E0%B8%99%E0%B9%8C.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "הפארק הלאומי קאנג קראצ׳אן": {
        "path": "images/guides/hua-hin/kaeng-krachan.jpg",
        "height": 667,
        "artist": "Kriengsak Jirasirirojanakorn",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Phanoen_Thung_viewpoint_Kaeng_Krachan_National_Park_4.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "couples": {
      "כרם מונסון ואלי": {
        "path": "images/guides/hua-hin/monsoon-valley.jpg",
        "height": 664,
        "artist": "josef knecht",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hua_Hin_Hills_Monsoon_Valley_Vineyard_-_panoramio_-_josef_knecht.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      }
    },
    "families": {
      "קאו טאקיאב": {
        "path": "images/areas/hua-hin/khao-takiab-hill.jpg",
        "height": 666,
        "artist": "rudy.rijen Dav",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Takiap_-_Hua_hin_Thailand_-_panoramio_%281%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    }
  },
  "kol": {
    "mustSee": {
      "טאוון": {
        "path": "images/guides/koh-larn/tawaen.jpg",
        "height": 387,
        "artist": "Stefan Fussan",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tawaen_Beach,_Ko_Lan_0001.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "סאמה": {
        "path": "images/guides/koh-larn/samae.jpg",
        "height": 666,
        "artist": "iMahesh",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Samae_Beach_from_Windmill_view_point.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "פטאיה": {
        "path": "images/areas/pattaya/pattaya-beach.jpg",
        "height": 750,
        "artist": "Slyronit",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pattaya_beach_03.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "kan": {
    "mustSee": {
      "הגשר על נהר הקוואי": {
        "path": "images/guides/kanchanaburi/river-kwai-bridge.jpg",
        "height": 679,
        "artist": "Krzysztof Golik",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:River_Kwai_bridge_(20).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "נהר הקוואי": {
        "path": "images/guides/kanchanaburi/river-kwai.jpg",
        "height": 562,
        "artist": "David McKelvey from Brisbane, Australia",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Houseboats,_Khwae_Yai_River,_Kanchanaburi,_Thailand_(6969120070).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "מפלי אראוואן": {
        "path": "images/guides/kanchanaburi/erawan.jpg",
        "height": 669,
        "artist": "FearOfMusic",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Erawan_Falls_4.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "בית הקברות של בעלות הברית": {
        "path": "images/guides/kanchanaburi/war-cemetery.jpg",
        "artist": "Kirandeep Singh Walia",
        "source": "https://www.pexels.com/photo/tranquil-war-cemetery-in-lush-surroundings-32193385/",
        "license": "Pexels",
        "licenseUrl": "https://www.pexels.com/license/",
        "height": 667
      },
      "מוזיאון מסילת תאילנד–בורמה": {
        "path": "images/guides/kanchanaburi/railway-centre.jpg",
        "height": 642,
        "artist": "Gasson nz",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Exterior_of_the_Centre.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מעבר הלפייר": {
        "path": "images/guides/kanchanaburi/hellfire-pass.jpg",
        "height": 667,
        "artist": "Diliff",
        "license": "CC BY-SA 2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Hellfire_Pass_-_June_2004.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
      }
    },
    "dayTrips": {
      "הפארק הלאומי סאי יוק": {
        "path": "images/guides/kanchanaburi/sai-yok-np-a.jpg",
        "height": 564,
        "artist": "Cat2you",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:%E0%B8%A5%E0%B8%B3%E0%B8%98%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B2%E0%B8%A2%E0%B8%AA%E0%B8%B3%E0%B8%84%E0%B8%B1%E0%B8%8D%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B9%81%E0%B8%84%E0%B8%A7%E0%B8%99%E0%B9%89%E0%B8%AD%E0%B8%A25.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "couples": {
      "לינה ברפסודה צפה": {
        "path": "images/guides/kanchanaburi/river-kwai.jpg",
        "height": 562,
        "artist": "David McKelvey from Brisbane, Australia",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Houseboats,_Khwae_Yai_River,_Kanchanaburi,_Thailand_(6969120070).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "שקיעה על הנהר": {
        "path": "images/guides/kanchanaburi/kwai-sunset-a.jpg",
        "height": 667,
        "artist": "Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kanchanaburi%2C_Sunset_over_Kwai_River%2C_Afterglow%2C_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      }
    },
    "families": {
      "רכבת מסילת המוות": {
        "path": "images/guides/kanchanaburi/tham-krasae-a.jpg",
        "height": 667,
        "artist": "AramilFeraxa",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wiadukt_w_Tam_Krasae_2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "שיט ברפסודה על הנהר": {
        "path": "images/guides/kanchanaburi/kwai-rafts-b.jpg",
        "height": 659,
        "artist": "Ziegler175",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:ThaiRiverKwaiJungleRafts.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    }
  },
  "pai": {
    "mustSee": {
      "קניון פאי": {
        "path": "images/guides/pai/pai-canyon.jpg",
        "height": 562,
        "artist": "Sgroey",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pai_canyon_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "וואט פרה טאט מאה ין": {
        "path": "images/guides/pai/mae-yen.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pai_Big_Buddha_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מרכז פאי": {
        "path": "images/guides/pai/walking-street.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pai_Walking_Street_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "מפל מו פאנג": {
        "path": "images/guides/pai/mo-paeng.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mo_Paeng_Waterfall_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "גשר הבמבוק בון קו סו": {
        "path": "images/guides/pai/bamboo-bridge.jpg",
        "height": 781,
        "artist": "Eerin25",
        "license": "CC0",
        "source": "https://commons.wikimedia.org/wiki/File:Rice_paddy_in_Thailand_%28Boon_Kho_Ku_Sui_Bridge%29.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    },
    "dayTrips": {
      "מערת לוד": {
        "path": "images/guides/pai/tham-lod.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tham_Lot_(cave),_Nam_Lod,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "מאה הונג סון": {
        "path": "images/guides/pai/mae-hong-son.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chong_Kham_Lake_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "families": {
      "כפר סנטיצ׳ון": {
        "path": "images/guides/pai/santichon.jpg",
        "height": 750,
        "artist": "WalkOnWater93",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Santichon_Village.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "תצפית יון לאי": {
        "path": "images/guides/pai/yun-lai.jpg",
        "height": 563,
        "artist": "Visions of Domino",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Yun_Lai_Viewpoint%2C_Pai_%2823300304183%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      }
    },
    "couples": {
      "שקיעה בקניון": {
        "path": "images/guides/pai/pai-canyon.jpg",
        "height": 562,
        "artist": "Sgroey",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pai_canyon_1.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "ayu": {
    "mustSee": {
      "וואט מהאטאט": {
        "path": "images/guides/ayutthaya/wat-mahathat.jpg",
        "height": 666,
        "artist": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Templo_Mahathat,_Ayutthaya,_Tailandia,_2013-08-23,_DD_06.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "האי ההיסטורי": {
        "path": "images/guides/ayutthaya/historical-park.jpg",
        "height": 666,
        "artist": "Evilarry",
        "license": "Public domain",
        "source": "https://commons.wikimedia.org/wiki/File:Ayutthaya_Thailand_2004.jpg",
        "licenseUrl": ""
      },
      "וואט פרה סי סאנפט": {
        "path": "images/guides/ayutthaya/wat-phra-si-sanphet.jpg",
        "height": 666,
        "artist": "Supanut Arunoprayote",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Three_Chedi(s)_of_Wat_Phra_Si_Sanphet.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "וואט לוקאיסוטה": {
        "path": "images/guides/ayutthaya/wat-lokaya-sutha.jpg",
        "height": 566,
        "artist": "No(0)GoodNamesLeft",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:02f-Wat_Lokaya_Sutha_(NgnL)-08740.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "ארמון באנג פה אין": {
        "path": "images/guides/ayutthaya/bang-pa-in-hall.jpg",
        "height": 750,
        "artist": "Chainwit.",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bang_Pa-in_-_Ishavaraya_Divya_Asna_Hall_%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%99%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B9%84%E0%B8%AD%E0%B8%A8%E0%B8%A7%E0%B8%A3%E0%B8%A3%E0%B8%A2%E0%B9%8C%E0%B8%97%E0%B8%B4%E0%B8%9E%E0%B8%A2%E0%B8%AD%E0%B8%B2%E0%B8%AA%E0%B8%99%E0%B9%8C_%282025%29_-_img_02.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "וואט צ׳איוואטנאראם": {
        "path": "images/guides/ayutthaya/ayutthaya.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Chaiwatthanaram_2,_Ayutthaya,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      }
    },
    "dayTrips": {
      "בנגקוק": {
        "path": "images/guides/ayutthaya/wat-arun.jpg",
        "height": 750,
        "artist": "Clay Gilliland",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bangkok_along_the_Chao_Phraya_and_Wat_Arun_(15065231531).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      }
    },
    "families": {
      "השוק הצף של איותאיה": {
        "path": "images/guides/ayutthaya/floating-market.jpg",
        "height": 667,
        "artist": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mercado_flotante%2C_Ayutthaya%2C_Tailandia%2C_2013-08-23%2C_DD_10.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    }
  },
  "sok": {
    "mustSee": {
      "אגם צ׳או לאן": {
        "path": "images/guides/khao-sok/cheow-lan.jpg",
        "height": 695,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Trees_rising_out_of_Cheow_Lan_Lake,_blue_sky,_eternal_summer_in_Surat_Thani_edited.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "יער קאו סוק": {
        "path": "images/guides/khao-sok/khao-sok-forest.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Sok_primary_tropical_rainforest,_southern_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "שיט קאנו בנהר סוק": {
        "path": "images/guides/khao-sok/sok-river-a.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sok_River.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "כפר קאו סוק": {
        "path": "images/guides/khao-sok/khao-sok-village-a.jpg",
        "height": 750,
        "artist": "Pavel Kirillov",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Near_Khao_Sok_village_%2816419217457%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      }
    },
    "dayTrips": {
      "קאו לאק": {
        "path": "images/guides/khao-sok/police-boat.jpg",
        "height": 562,
        "artist": "Sgroey",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Lak_Police_Boat_813_Monument.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "couples": {
      "לינה בבקתה צפה על האגם": {
        "path": "images/guides/khao-sok/floating-bungalows.jpg",
        "artist": "Aleksandra B.",
        "source": "https://unsplash.com/photos/a-row-of-huts-sitting-on-top-of-a-body-of-water-MHLvBB08GkA",
        "license": "Unsplash",
        "licenseUrl": "https://unsplash.com/license",
        "height": 667
      }
    },
    "families": {
      "שבילי הליכה בפארק": {
        "path": "images/guides/khao-sok/khao-sok-forest.jpg",
        "height": 666,
        "artist": "© Vyacheslav Argenberg",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Khao_Sok_primary_tropical_rainforest,_southern_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      }
    }
  },
  "udo": {
    "mustSee": {
      "באן צ׳יאנג": {
        "path": "images/guides/udon-thani/ban-chiang.jpg",
        "height": 532,
        "artist": "Steve from Bangkok, Thailand",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ban_Chiang_excavations.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "נונג פראג׳אק": {
        "path": "images/guides/udon-thani/nong-prajak-ducks.jpg",
        "height": 667,
        "artist": "Arne1979",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Enten-NongPrajak-UdonThani.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "אגם הלוטוס האדום": {
        "path": "images/guides/udon-thani/red-lotus-lake.jpg",
        "height": 750,
        "artist": "ToeHA",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Red_Lotus_Lake,_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "פארק פו פראבאט": {
        "path": "images/guides/udon-thani/phu-phrabat-b.jpg",
        "height": 750,
        "artist": "Joachim Lutz",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2014020502_Phu_Phrabat_W.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "מקדש פו טוק": {
        "path": "images/guides/udon-thani/wat-phu-tok.jpg",
        "height": 750,
        "artist": "Carly 64",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Phu_Tok.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "couples": {
      "שקיעה באגם נונג פראג׳אק": {
        "path": "images/guides/udon-thani/nong-prajak-ducks.jpg",
        "height": 667,
        "artist": "Arne1979",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Enten-NongPrajak-UdonThani.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "ubo": {
    "mustSee": {
      "וואט תונג סי מואנג": {
        "path": "images/guides/ubon-ratchathani/wat-thung-si-mueang.jpg",
        "height": 1400,
        "artist": "Xiengyod~commonswiki",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Thung_Sri_Mueang,_Ubon_Ratchathani_-_statue_of_Phra_Rajaratanobol_(Phim_Narado).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "פארק פה טאם": {
        "path": "images/guides/ubon-ratchathani/pha-taem.jpg",
        "height": 647,
        "artist": "Alabama Martin Künzel, Berlin, 2012",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pha_Taem_National_Park_Thailand.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "סם פאן בוק": {
        "path": "images/guides/ubon-ratchathani/sam-phan-bok-rocks.jpg",
        "height": 666,
        "artist": "Charin ninsu",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:%E0%B8%AA%E0%B8%B2%E0%B8%A1%E0%B8%9E%E0%B8%B1%E0%B8%99%E0%B9%82%E0%B8%9A%E0%B8%81_-_panoramio_%284%29.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "וואט סירינדהורן": {
        "path": "images/guides/ubon-ratchathani/wat-sirindhorn.jpg",
        "height": 667,
        "artist": "Supanut Arunoprayote",
        "license": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Sirindhorn_Wararam_Phu_Phrao_20251227.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "מרכז אובון": {
        "path": "images/guides/ubon-ratchathani/wat-thung-si-mueang.jpg",
        "height": 1400,
        "artist": "Xiengyod~commonswiki",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Thung_Sri_Mueang,_Ubon_Ratchathani_-_statue_of_Phra_Rajaratanobol_(Phim_Narado).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "dayTrips": {
      "קונג צ׳יאם": {
        "path": "images/guides/ubon-ratchathani/khong-chiam.jpg",
        "height": 600,
        "artist": "Oatz",
        "license": "Public domain",
        "source": "https://commons.wikimedia.org/wiki/File:Mekong_River_in_Khong_Chiam.jpg"
      }
    },
    "families": {
      "פסטיבל הנרות": {
        "path": "images/guides/ubon-ratchathani/candle-festival.jpg",
        "height": 750,
        "artist": "PhiPhiUbon",
        "license": "CC0",
        "source": "https://commons.wikimedia.org/wiki/File:Buntharik_District_in_Ubon_Ratchathani_Candle_Festival_-_July_2026.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    },
    "couples": {
      "שקיעה על נהר המון": {
        "path": "images/guides/ubon-ratchathani/mun-river.jpg",
        "height": 750,
        "artist": "Christophe95",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mun_River_in_Ubon_Ratchathani.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  }
};

/* תמונות לאטרקציות בתשלום (לשונית "אטרקציות" ועמודי המדריך). המפתח הוא שם האטרקציה כפי שהוא ב־js/data/tours.js. */
const TOUR_PHOTOS = {
  "bkk": {
    "ספארי וורלד": {
      "path": "images/guides/bangkok/safari-world.jpg",
      "height": 667,
      "artist": "Lerdsuwa",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Safari_World.jpg",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
    },
    "שיט ארוחת ערב בנהר": {
      "path": "images/guides/bangkok/dinner-cruise.jpg",
      "height": 667,
      "artist": "permanently scatterbrained",
      "license": "CC BY 2.0",
      "source": "https://www.flickr.com/photos/iamagenious/365652448/",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
    },
    "טיול יום לאיותאיה": {
      "path": "images/guides/ayutthaya/wat-mahathat.jpg",
      "height": 666,
      "artist": "Diego Delso",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Templo_Mahathat,_Ayutthaya,_Tailandia,_2013-08-23,_DD_06.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "טיול יום לקנצ׳נבורי": {
      "path": "images/guides/kanchanaburi/river-kwai-bridge.jpg",
      "height": 679,
      "artist": "Krzysztof Golik",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:River_Kwai_bridge_(20).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "השוק הצף ושוק הרכבת": {
      "path": "images/guides/bangkok/damnoen-saduak.jpg",
      "height": 667,
      "artist": "No(0)GoodNamesLeft",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%2802g%29_Damnoen_Saduak_Floating_Market_%28NgnL%29-07580.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "מופע הקברט קליפסו": {
      "path": "images/guides/bangkok/calypso.jpg",
      "height": 562,
      "artist": "Azreey",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Bangkok_-_Calypso_Cabaret_show.JPG",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "סיור אוכל בבנגקוק": {
      "path": "images/guides/bangkok/food-tour-a.jpg",
      "height": 614,
      "artist": "Marcin Konsek",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:2016_Bangkok%2C_Dystrykt_Samphanthawong%2C_Ulica_Yaowarat%2C_Uliczne_jedzenie_%2801%29.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  "hkt": {
    "אי ג׳יימס בונד": {
      "path": "images/guides/phuket/james-bond-island.jpg",
      "height": 667,
      "artist": "Diego Delso",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Isla_Tapu,_Phuket,_Tailandia,_2013-08-20,_DD_36.JPG",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "מופע פוקט פנטזי": {
      "path": "images/guides/phuket/fantasea.jpg",
      "height": 667,
      "artist": "Walter Lim",
      "license": "CC BY 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Phuket_FantaSea_(6548117563).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
    },
    "טרקטורונים (ATV)": {
      "path": "images/guides/phuket/atv.jpg",
      "height": 667,
      "artist": "gstrosaker",
      "license": "CC BY-SA 2.0",
      "source": "https://www.flickr.com/photos/28477708@N04/5550553698/",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
    },
    "חוות פילים טיפולית": {
      "path": "images/guides/phuket/elephants.jpg",
      "height": 667,
      "artist": "un.cloned",
      "license": "CC BY 2.0",
      "source": "https://www.flickr.com/photos/uncloned/45786034584/",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
    }
  },
  "pha": {
    "מסיבת הירח המלא": {
      "path": "images/guides/koh-phangan/full-moon-party.jpg",
      "height": 667,
      "artist": "Per Meistrup",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Full-Moon-Party-2016_DSC03418w.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "מסיבת חצי הירח": {
      "path": "images/guides/koh-phangan/half-moon.jpg",
      "height": 667,
      "artist": "Deiz",
      "license": "CC BY 2.5",
      "source": "https://commons.wikimedia.org/wiki/File:Halfmoondeiz.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.5"
    }
  },
  "cmi": {
    "הספארי הלילי": {
      "path": "images/guides/chiang-mai/night-safari.jpg",
      "height": 667,
      "artist": "KungDekZa",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Chiang_Mai_Night_Safari_Rhinoceros.JPG",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "מקלט פילים אתי": {
      "path": "images/guides/chiang-mai/elephants.jpg",
      "height": 667,
      "artist": "Evo Flash",
      "license": "CC BY 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Patara_Elephant_Sanctuary,_Chiang_Mai_2012.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
    }
  },
  "pty": {
    "פארק המים קולומביה פיקצ׳רס": {
      "path": "images/guides/pattaya/aquaverse.jpg",
      "height": 667,
      "artist": "Tozpithan",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Aquaverse_mega_pool.jpg",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
    },
    "פארק המים רמאיאנה": {
      "path": "images/guides/pattaya/ramayana.jpg",
      "height": 667,
      "artist": "Ramayana Water Park",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:RWP-Overview.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "ריפליס": {
      "path": "images/guides/pattaya/ripleys.jpg",
      "height": 665,
      "artist": "PattayaPatrol",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:DZ6_1741_A_bright_red_vintage_airplane_appears_to_have_crash-landed_into_the_rooftop_of_a_bustling_nighttime_shopping_complex_drawing_visitors_toward_the_illuminated_Ripleys_Believe_It_or_Not_museum_entrance.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "מיני סיאם": {
      "path": "images/guides/pattaya/mini-siam.jpg",
      "height": 750,
      "artist": "Ruslik0",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Mini_Siam_%28Pattaya%29_42.JPG",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "גן החיות הפתוח קאו קיאו": {
      "path": "images/guides/pattaya/khao-kheow.jpg",
      "height": 665,
      "artist": "Dean Croshere",
      "license": "CC BY 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:White_Tiger_%284323862577%29.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
    }
  },
  "lak": {
    "איי סורין": {
      "path": "images/guides/khao-lak/surin-islands.jpg",
      "height": 667,
      "artist": "The Cosmonaut",
      "license": "CC BY-SA 2.5 ca",
      "source": "https://commons.wikimedia.org/wiki/File:Unnamed_beach,_North_Surin_Island_panorama.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/ca/deed.en"
    },
    "מפרץ פאנג נגה ואי ג׳יימס בונד": {
      "path": "images/guides/phuket/phang-nga.jpg",
      "height": 666,
      "artist": "© Vyacheslav Argenberg",
      "license": "CC BY 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Phang_Nga_Bay,_Karst_islands,_Thailand.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
    }
  },
  "kan": {
    "הפארק הלאומי סאי יוק": {
      "path": "images/guides/kanchanaburi/sai-yok-noi.jpg",
      "height": 667,
      "artist": "Draeco",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Sai_Yok_Noi_Falls_wv.JPG",
      "licenseUrl": ""
    },
    "רכבת מסילת המוות": {
      "path": "images/guides/kanchanaburi/death-railway.jpg",
      "height": 667,
      "artist": "Nick Steemans",
      "license": "CC BY 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Kanchanaburi,_death_railway_-_panoramio.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
    },
    "שיט ברפסודה על הנהר": {
      "path": "images/guides/kanchanaburi/bamboo-rafting.jpg",
      "height": 667,
      "artist": "Nagyman",
      "license": "CC BY-SA 2.0",
      "source": "https://www.flickr.com/photos/nagy/2812747/",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
    }
  },
  "lan": {
    "הפארק הלאומי מו קו לנטה": {
      "path": "images/guides/koh-lanta/national-park.jpg",
      "height": 667,
      "artist": "Krzysztof Golik",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Lighthouse_in_Mu_Ko_Lanta_NP_(1).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "שייט ארבעת האיים": {
      "path": "images/guides/koh-lanta/koh-kradan.jpg",
      "height": 667,
      "artist": "Marcin Konsek",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:2016_Prowincja_Trang,_Ko_Kradan_(02).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "קו רוק": {
      "path": "images/guides/koh-lanta/koh-rok.jpg",
      "height": 667,
      "artist": "dronepicr",
      "license": "CC BY 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Beach_ko_rok_yai,_Thailand_-_Strand_(19507307333).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
    }
  },
  "tao": {
    "תצפית ג׳ון סוואן": {
      "path": "images/guides/koh-tao/john-suwan.jpg",
      "height": 667,
      "artist": "kallerna",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:John-Suwan_Viewpoint_Ko_Tao_3.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "צלילה": {
      "path": "images/guides/koh-tao/diving.jpg",
      "height": 667,
      "artist": "Amada44",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Diving_Ko_Tao,_Thailand_1143.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "שייט סביב האי": {
      "path": "images/guides/koh-tao/longtails.jpg",
      "height": 667,
      "artist": "ויקישיתוף",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Koh_Tao_Mae_Haad_longtails.jpg",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "cha": {
    "שייט שנורקל לאיים בדרום": {
      "path": "images/guides/koh-chang/koh-rang.jpg",
      "height": 667,
      "artist": "kallerna",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Small_island_next_to_Ko_Rang.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "קיאקים במנגרובים": {
      "path": "images/guides/koh-chang/mangrove.jpg",
      "height": 667,
      "artist": "MintJazzMania",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:ID_1045_Salakpetch_Mangrove_Forest,_Mu_Ko_Chang_National_Park,_%E0%B8%AD%E0%B8%8A.%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%8A%E0%B9%89%E0%B8%B2%E0%B8%87_YMD_20200213_172218.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  "cri": {
    "הבית השחור (באן דאם)": {
      "path": "images/guides/chiang-rai/baan-dam.jpg",
      "height": 667,
      "artist": "Szwendam się",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Muzeum_Baan_Dam,_nazywane_%E2%80%9ECzarnym_Domem%E2%80%9D_w_Chiang_Rai,_Tajlandia.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  "hua": {
    "ארמון מריגדאיוואן": {
      "path": "images/guides/hua-hin/mrigadayavan.jpg",
      "height": 667,
      "artist": "Supanut Arunoprayote",
      "license": "CC BY 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Maruekkhathayawan_(III).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
    },
    "מערת פראיה נקון": {
      "path": "images/guides/hua-hin/phraya-nakhon.jpg",
      "height": 667,
      "artist": "BerryJ",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:01-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%99%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B8%84%E0%B8%B9%E0%B8%AB%E0%B8%B2%E0%B8%84%E0%B8%A4%E0%B8%AB%E0%B8%B2%E0%B8%AA%E0%B8%99%E0%B9%8C.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "הפארק הלאומי קאנג קראצ׳אן": {
      "path": "images/guides/hua-hin/kaeng-krachan.jpg",
      "height": 667,
      "artist": "Kriengsak Jirasirirojanakorn",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Khao_Phanoen_Thung_viewpoint_Kaeng_Krachan_National_Park_4.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  "kbi": {
    "קיאקים במנגרובים": {
      "path": "images/guides/krabi/ao-thalane-kayak.jpg",
      "height": 667,
      "artist": "Christophe95",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Kayaking_in_Ao_Thalane_04.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "מקלט פילים": {
      "path": "images/guides/krabi/elephant-sanctuary.jpg",
      "height": 667,
      "artist": "Capt' Gorgeous",
      "license": "CC BY 2.0",
      "source": "https://www.flickr.com/photos/ben_salter/49096710382/",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
    },
    "אי ג׳יימס בונד": {
      "path": "images/guides/phuket/james-bond-island.jpg",
      "height": 667,
      "artist": "Diego Delso",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Isla_Tapu,_Phuket,_Tailandia,_2013-08-20,_DD_36.JPG",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "טיפוס צוקים בריילי": {
      "path": "images/guides/krabi/railay-climbing.jpg",
      "height": 650,
      "artist": "Thitigul Kaewchingdoung",
      "license": "CC BY 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Extreme_At_Railay_%2863650921%29.jpeg",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
    }
  },
  "udo": {
    "פארק פו פראבאט": {
      "path": "images/guides/udon-thani/phu-phra-bat.jpg",
      "height": 667,
      "artist": "Theppitak Karoonboonyanan",
      "license": "CC BY-SA 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Rock_formation_in_Phu_Phra_Bat.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
    }
  },
  "phi": {
    "צלילה ושנורקל": {
      "path": "images/guides/koh-phi-phi/snorkeling.jpg",
      "height": 667,
      "artist": "eliduke",
      "license": "CC BY-SA 2.0",
      "source": "https://www.flickr.com/photos/elisfanclub/2696469052/",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
    }
  }
};
{
  // אטרקציות שמשתמשות בתמונה שכבר קיימת במדריך: [יעד, שם האטרקציה, יעד המקור, שם התמונה במקור]
  const reuse = [
    ["pha", "טיול יום לקו טאו ולקו ננג יואן", "pha", "קו ננג יואן"],
    ["cmi", "טיול יום לצ׳יאנג ראי", "cmi", "צ׳יאנג ראי"],
    ["cmi", "טיול יום לדוי אינתנון", "cmi", "דוי אינתנון"],
    ["lak", "קאו סוק ואגם צ׳או לאן", "sok", "אגם צ׳או לאן"],
    ["phi", "שייט לפי פי ליי ולמפרץ מאיה", "phi", "מפרץ מאיה"],
    ["phi", "קיאק לחוף הקופים", "phi", "חוף הקופים"],
    // שמות כפי שהם ב־js/data/activities.js (רשימת "אטרקציות בתשלום" במדריכי היעדים הקטנים)
    ["phi", "שיט למפרץ מאיה", "phi", "מפרץ מאיה"],
    ["lan", "סיור שנורקל לקו רוק", "lan", "קו רוק"],
    ["tao", "שיט שנורקל סביב קו טאו", "tao", "שייט סביב האי"],
    ["tao", "צלילת היכרות", "tao", "צלילה"],
    ["cha", "שיט שנורקל מדרום לקו צ׳אנג", "cha", "שייט שנורקל לאיים בדרום"],
    ["kan", "פארק אראוואן", "kan", "מפלי אראוואן"],
    ["udo", "שיט באגם הלוטוסים האדומים", "udo", "אגם הלוטוס האדום"],
    ["ayu", "הפארק ההיסטורי איותאיה", "ayu", "וואט מהאטאט"],
    ["sok", "שיט באגם צ׳או לאן", "sok", "אגם צ׳או לאן"],
  ];
  const find = (id, title) => (TOUR_PHOTOS[id] || {})[title] || Object.assign({}, ...Object.values(GUIDE_PHOTOS[id] || {}))[title];
  for (const [id, title, from, key] of reuse) if (find(from, key)) (TOUR_PHOTOS[id] ||= {})[title] = find(from, key);
  for (const [id, shots] of Object.entries(TOUR_PHOTOS)) (GUIDE_PHOTOS[id] ||= {}).tours = shots;
}
;
/* data/paid.js */
/* אטרקציות שנדרש בהן כרטיס, דמי כניסה או סיור בתשלום. המפתח הוא שם האטרקציה כפי שהוא מופיע ב־GUIDES. */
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
/* data/attractions-en.js */
/* שמות האטרקציות באנגלית, כפי שהן מופיעות בשלטים ובמפות. המפתח הוא השם בעברית כפי שהוא ב־GUIDES. */
const ATTR_EN = {
  "הארמון המלכותי ומקדש הבודהה מאמרלד": "Grand Palace & Wat Phra Kaew",
  "ואט פו": "Wat Pho",
  "ואט ארון": "Wat Arun",
  "שוק צ׳טוצ׳ק": "Chatuchak Weekend Market",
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
/* data/tours.js */
/* אטרקציות בתשלום שאפשר להזמין דרכנו: מוצגות בלשונית "אטרקציות" עם כפתור "הוסיפו למסלול".
 * [שם בעברית, שם באנגלית, תיאור קצר, קטגוריות]. photo: נתיב תמונה אופציונלי בתוך images/tours/<יעד>/.
 * קטגוריות: sea ים ושייט · extreme אקסטרים · family משפחות · animals בעלי חיים · shows מופעים ומסיבות · culture תרבות וטיולי יום · couples זוגות */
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
/* data/route-map.js */
/* קווי המתאר של תאילנד ומיקום כל יעד במפה המאוירת (אותן נקודות של thailand-map.html, בתיבה 320×480) */
const ROUTE_MAP = {"outline": "M207.6,267.5L207.1,270.5L205.1,269.3L205.6,267.7L206.3,267L207.6,267.5ZM201.5,258.4L201.6,259.1L199.9,258.6L199.2,258.8L197.3,258.7L196.3,254.6L196.4,253.7L197.8,254L199.9,256L200.9,257.4L201.5,258.4ZM64.9,376.9L64.5,379.1L63.2,379L61.7,380.4L61.1,380.6L59.9,376.2L61.2,370.1L62,369.3L62.9,370.9L65.8,371.6L64.6,375.1L64.9,376.9ZM123.2,16.9L122.9,18.6L123.8,19L124.9,18.2L126.4,16.3L128,15.2L129.8,14.9L131.7,16.2L133.7,19.1L135.7,20.8L136.7,20.9L137.4,22.3L137.5,23.5L136.5,26.2L134.9,29.3L132.5,33.2L133.3,36.4L136.5,39L140.3,40.6L144.3,40.2L146.4,39.4L148.2,38.1L149.8,37.5L151.9,37.4L158.3,38.3L160.2,39.2L160.5,41L159.7,45.6L160.7,49L162.5,52.5L162.7,55.8L160.5,61.1L158.6,66.2L156.6,68.6L155.1,70.2L154.6,71.3L154.7,72.3L156.2,73.8L157.7,75.8L158.1,77.7L157.9,80L156.9,83.1L153,90L149.9,96.2L151.5,97.4L154.6,98.3L156.6,99.2L158.7,98.6L163.2,95L167.1,92.3L171.9,89.5L172.2,89.3L176.4,87.3L178.3,85.5L179.3,83.1L180.8,82.2L182.8,82.8L185.2,81.7L188.2,79.2L190.4,78L192,78.2L194.9,79.8L199,82.8L202.6,84.5L205.8,85.1L207.3,86.2L207.3,87.9L208,88.9L209.5,89.4L210.1,89.2L210,88.4L211.4,87.2L214.5,85.7L217.6,84.8L220.7,84.5L222.7,83.3L224.1,80.1L226.1,77.7L227.8,76.6L229.9,76L230.5,75.3L229.5,74.3L229.6,73.3L230.8,72.3L233.5,71.8L237.6,72L242.4,73L247.9,74.9L251.6,75.5L253.3,74.8L256.7,77.8L261.7,84.4L266,89.4L269.6,92.8L273.3,95.4L277.3,97.2L280.1,99.7L282.7,104.4L280.8,110.9L280.3,116.5L280.5,123.3L282.9,128.6L287.3,132.2L289.9,135.2L290.6,137.5L294.1,139.4L300.2,141L302.8,142.5L301.8,143.8L301.7,145.3L302.6,147L304.7,148.5L308.1,149.6L310.2,150.8L310.8,152.1L310.7,154.1L309.9,156.9L308.5,159.1L306.4,160.6L306.2,161.8L305.7,163.7L305.7,167.4L307.1,169.9L307.6,173.1L306.8,175.6L306,180.9L305.9,183L305.2,184.7L303.4,186.4L300.6,188L297.3,189.4L295.2,190.1L294.8,190.4L293.3,192L291.5,193.5L290.1,193.5L289.1,192.7L288.4,191.7L288,189.5L284.9,188.4L281.5,187.7L274.6,188.8L269,189.4L262.7,188.6L256.8,189.6L254.4,189.7L251.6,189.6L248.8,189.6L246.2,189.2L241.4,187.9L239.6,188L235.7,189.1L231.7,189.9L227.8,190.5L222.1,192.8L217.9,196.1L216.7,198.5L214.6,200.9L211.8,204.7L208.1,208.3L205.5,210L206.2,210.9L205.6,212.1L201.6,212.6L198.4,212.9L197.9,213.4L198.2,220.7L199.3,223.5L201.4,226.8L202.7,228.7L203.7,234.1L204,238.7L208.4,241.6L210.9,243.8L212.7,245.7L212.1,247L211,250.7L212,255.5L218.2,265.9L218.8,266.6L218,266.7L217,264.7L213.9,261.3L212.9,257.7L209.3,253.8L207.2,252.2L206.5,253.5L205.4,254.9L201.8,252.9L198.7,250.8L195.8,246.7L195.4,247.6L194.8,248.5L191.6,245.3L188.2,242.7L185.1,241.8L183.2,240.9L181.4,239.5L177.6,238.1L168.1,240.2L156.1,238.6L151.4,240.1L149.5,239.1L148.4,237.4L149.5,234.4L149.7,228.1L151.2,223.7L150.5,220.3L151.2,218.7L151.7,216.6L149.8,215.7L141.3,214L139.5,212.6L137.2,214.2L127,215.1L123.2,216.4L119.6,218.9L118.7,222L120.7,224.1L122.1,227.8L118.4,235.7L117.8,238.1L119.2,247.8L118.6,253.1L116.6,256.7L113.5,259.9L112.2,265.4L109.7,267.9L106.3,273.7L104.1,280.9L102.5,284.2L101.6,290.3L94.7,299.6L93.1,304.8L90.6,306.8L91.5,308.4L91.6,311L90.8,318L90.5,323.8L91.5,326.9L94.8,333.1L94,334.9L93.6,337.4L96.4,338.6L98.4,338.9L109.6,336L113.4,336.7L114.8,339.5L115.8,341.8L117.7,354.6L118.6,357L120.9,359.3L123.4,361.7L124.2,361.3L124.4,360.4L124.6,359.4L126.8,361.8L128.5,366.3L134.4,390.3L136.1,393.3L137.5,396.5L133.9,395L133,389.6L131.9,387.4L130.7,387.1L128.6,387.1L128.5,386.2L130,384.4L129.8,382.3L127.7,380.6L124.4,382L124.5,385.7L126,388.6L131.6,395L133.4,397.7L135.7,398.4L138.9,398L142.9,400.7L145.9,403.3L153.6,407.1L158.2,406.7L163.3,405.8L166.6,406L169.9,407L173.9,410.2L180.2,418.3L190.4,425.1L189.3,426.7L188.9,429.3L184.8,432.7L184.2,434.7L182.7,437.2L179.9,438.5L177.5,438.8L176.1,438.5L175.1,438L173.4,435.7L172.6,434.9L171.9,434.8L166.7,436.4L161.7,438.2L160.8,439.8L159.5,441.7L158,442.5L156.9,442.6L155.8,441.5L153.9,440.1L152.4,438.7L152.8,436.6L155.6,433.4L155.9,431.1L155.6,427.3L154.8,425.1L154,425L152.6,424.6L148.7,425L146.8,422.5L146,419.7L144.7,418.8L143.3,418.2L140.4,419.1L138.2,418.5L130.7,416.2L127.9,412.3L126.4,412.2L125,412.6L124.5,413.5L123.7,417.9L123.1,419.3L114.5,410.4L108.7,406.7L109.5,400L107.7,398.7L105.5,398.6L103.8,396.8L105.3,392.8L103,393.5L99.8,393.4L97.2,392.3L95.2,386.8L94,385.1L91.2,382.3L87.6,382.3L86.5,380.9L86.7,377.4L84.1,375.2L80.7,373.4L77.8,372.4L74.9,366.7L72.6,365.3L70.7,364.1L68,364.9L67.1,366.9L65.3,368.9L63.3,368.7L61.4,367.5L59.1,361.8L58.7,358.3L59.2,351.8L62.1,346L63.6,336.7L66.1,330.8L67.8,328.8L70.1,320.8L74.9,310.6L75.4,308.4L76.4,305.9L77.1,303.6L77.4,299.9L76.7,298L76.7,296.9L77.8,295.6L81.2,293.2L85.9,289.4L91.5,284L97.2,275.8L100.1,271L101.2,269.3L102.5,268.8L104.5,267.2L105.8,265.4L105.9,264.4L102.8,255.5L100.7,252.6L99.7,249.1L99.2,246.7L98.4,244.4L98.8,242.2L97.6,240.9L95.1,239.2L92.5,236.6L90.9,232.5L90.9,230.2L89.2,228.2L88.7,226.1L89.7,224.1L91,222.3L90.8,214.7L90.3,212.4L89.7,208.3L87.9,205.2L85.5,201.6L82.7,198.7L75.5,193.3L70.4,189.7L67.8,186.4L64.6,182.6L62.3,179.9L59.4,176.5L57.9,171.8L57,166.8L57.5,165.2L58.9,164.1L60.7,163.2L62.2,163L66.4,160.7L69.3,160.9L69.9,160.4L70.2,159.4L69.9,154.9L70,148.8L70.5,143.9L71.1,140.6L78.8,136.9L80.4,135.2L81.2,133.5L81.2,131.9L80.6,130.7L79.4,130L74.4,133.2L73.5,132.5L71.2,127.2L70.2,125.5L68.8,123.6L67.3,120.9L67,116.1L65.9,113.8L59.7,108.8L56.9,106.1L53.1,102.3L48.6,97.6L44,93.3L41.8,90.6L41,90L40.8,88.9L42.2,86L41.5,83L39.2,79.1L38.2,76.6L38.5,75.7L37.4,75.3L34.8,75.5L32.3,73.7L29.9,69.8L29.7,69.1L30.5,69.1L33.5,69.8L34.5,69.7L36.6,68.8L39.8,67.8L41.7,67.5L42.4,67L42.6,66.1L41,57.1L41.3,55.2L44.3,51.3L44,47.4L44.8,41.8L48.2,37.9L50.7,36.1L51.5,33.4L52.7,32.8L54.8,33L59.1,35.1L61,35.2L63.6,35.1L66.5,35L67.8,34.8L76.9,32.7L78.9,32.5L80.8,32.8L82.2,32.7L83.6,31.8L84.6,30.1L85.7,24.9L86.4,24L87.5,23.2L89.4,22.7L91.7,22.8L94.6,23.8L96.5,23.8L98.6,23.4L100.4,22.7L101.5,21.8L102.1,20.7L101.6,18.5L100.2,15.9L100.6,15.6L103.1,16.2L106.7,16.8L109.5,16.7L111.3,16.2L113.1,15L115.3,13.8L117.4,14.1L119.1,15.1L123.2,16.9ZM121.5,324.9L121.2,325.4L119.9,324.5L118.9,323.4L118.4,322.1L120.5,322.1L121.5,323.4L121.5,324.9ZM121.4,328.1L121.6,329.7L120.8,331.7L117.7,332.9L116.7,331.3L116.9,328.9L117.4,328.3L120.5,328.4L121.4,328.1ZM107.5,417L106.9,417.1L105.6,414.8L107.2,411.4L108.8,415.6L107.5,417ZM71.1,376L70.7,376.5L69,371L71.5,372.4L71.1,376ZM61.5,343.6L59.5,343.9L59.8,342.3L60.3,341.3L61.2,341.1L61.6,342.8L61.5,343.6ZM87.7,385.9L88.5,389.4L87.3,388.7L86.3,387.2L86.3,385L86.5,384.6L87.7,385.9Z", "pts": {"cmi": [76, 68], "cri": [144, 33], "kan": [83, 195], "bkk": [112, 207], "pty": [175, 231], "cha": [223, 260], "tao": [163, 299], "pha": [187, 324], "sam": [205, 351], "hkt": [48, 373], "kbi": [128, 362], "phi": [65, 407], "udo": [225, 105], "ubo": [271, 187], "pai": [56, 58], "ayu": [123, 187], "hua": [87, 254], "kol": [132, 265], "sok": [79, 350], "lak": [62, 361], "lan": [148, 412], "sme": [196, 247], "kud": [234, 282], "lip": [118, 438], "yao": [92, 378], "skt": [96, 128]}};
;
/* core.js */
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
;
/* callback.js */
/* טופס "חזרו אליי": שם וטלפון, בלי לבנות מסלול. נפתח מכל כפתור שיש לו data-callback.
   הקובץ נטען בכל העמודים: בעמוד הראשי כחלק מ־home.bundle.js, ובעמודים הנבנים מתוך tools/page-head.html.
   כאן יושבת גם שליחת הלידים עצמה (rtLead.send), שמשמשת את כרטיס המסלול בעמוד הראשי. */
{
  /* FormSubmit שולח מייל ל־rraztours@gmail.com, ו־Web3Forms שומר עותק גיבוי (app.web3forms.com, לשונית Submissions) */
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

  /* שני ערוצים במקביל, מספיק שאחד הצליח. מחזיר true אם הפנייה נשלחה */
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
    /* לחיצה על הרקע הכהה סוגרת */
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

  /* בעמוד הראשי: כפתור צף שמופיע אחרי שגוללים מעבר לתמונת הפתיחה */
  const hero = document.querySelector("header.hero");
  if (hero && "IntersectionObserver" in window) {
    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "cb-fab";
    fab.dataset.callback = "fab";
    fab.textContent = "חזרו אליי";
    fab.hidden = true;
    document.body.appendChild(fab);
    /* הכפתור מוסתר כל עוד רואים את תמונת הפתיחה או כפתור "חזרו אליי" אחר, כדי שלא יופיעו שניים יחד */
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
/* guide-render.js */
/* בניית תוכן מדריך יעד כמחרוזת HTML. משמש גם את הדפדפן וגם את tools/build-pages.js שמייצר עמודים קבועים לגוגל. */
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
        `<dl class="g-facts">${[["למי מתאים", d.aud], ...g.facts].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`,
    ],
    ["when", `מתי לטוס ל${nm}`, bullets(g.when) + `<p class="g-more-links"><a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד: כל החודשים</a></p>`],
    ["getting", "איך מגיעים ואיך מתניידים", list(g.getting) + `<p class="g-more-links"><a href="/getting-around-thailand/">תחבורה בכל יעדי תאילנד</a> · <a href="/transfers/">מעברים בין היעדים</a></p>`],
    [
      "areas",
      `איפה לישון ב${nm}`,
      areas
        ? `<p class="g-lead">${esc(areas.intro)}</p><div class="area-grid">${areas.areas.map((a) => `<article class="area-card">${areaPhoto(a, nm)}<h3>${esc(a.n)}</h3><p>${esc(a.d)}</p><p class="area-for"><b>מתאים ל:</b> ${esc(a.f)}</p>${a.c ? `<p class="area-note">${esc(a.c)}</p>` : ""}</article>`).join("")}</div>`
        : "",
    ],
    ["see", "מה חובה לראות", list(g.mustSee, photos.mustSee, `לכל האטרקציות ב${nm}`)],
    ["families", "למשפחות עם ילדים", list(g.families, photos.families)],
    ["couples", "לזוגות", list(g.couples, photos.couples)],
    ["trips", "טיולי יום", list(g.dayTrips, photos.dayTrips)],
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
    ["food", "מסעדות", bullets(g.food) + (g.foodPhotos ? `<div class="g-food-photos">${g.foodPhotos.map((f) => `<figure><img src="/${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" width="828" height="488"><figcaption>${esc(f.alt)}</figcaption></figure>`).join("")}</div>` : "") + (g.foodNav ? `<p class="g-food-nav"><b>${esc(g.foodNav.n)}: ניווט</b> <a class="btn ghost-dark" href="https://waze.com/ul?q=${encodeURIComponent(g.foodNav.q)}&navigate=yes" target="_blank" rel="noopener">Waze</a> <a class="btn ghost-dark" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g.foodNav.q)}" target="_blank" rel="noopener">Google Maps</a>${g.foodNav.site ? ` <a class="btn ghost-dark" href="${esc(g.foodNav.site)}" target="_blank" rel="noopener">לאתר המסעדה</a>` : ""}</p>` : "")],
    ["shop", "קניות", g.shop ? bullets(g.shop) : ""],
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
    ["plan", "מסלול מומלץ", list(g.itinerary)],
    ["tips", "טיפים חשובים", bullets(g.tips) + warning],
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
/* quiz.js */
/* שאלון והמלצת מסלול */
/* ---------- quiz ---------- */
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
/* החודש הקרוב שנבחר: אם החודש כבר עבר השנה, הכוונה לשנה הבאה */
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
        /* זוג = 2 מבוגרים, לבד = 1. במשפחה ממלאים 2 רק אם השדה ריק. */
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

/* ---------- recommendation ---------- */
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
/* picks.js */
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
;
/* plan.js */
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
  /* כשהכפתור נחסם בקצה הטווח, הפוקוס עובר לכפתור השני */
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

/* עדכון הסיכום וההודעה כשמסמנים אטרקציה מתוך המסלול */
function refreshPlanMessage() {
  if (!plan.length || !$("message-text")) return;
  const total = plan.reduce((sum, stop) => sum + stop.n, 0);
  $("route-review-content").innerHTML = renderRouteReview(total);
  const text = message(total);
  $("message-text").textContent = text;
  $("plan-wa").href = "https://wa.me/972505192599?text=" + encodeURIComponent(text);
}
;
/* destinations.js */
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
/* guides.js */
/* אטרקציות, מלונות לפי יעד, מעברים וחלון פרטי יעד */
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
/* route-card.js */
/* בחירת מלון ואטרקציות בתוך שורת היעד בכרטיס. חלונית אחת פתוחה בכל פעם */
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
  /* אחרי בחירת מלון החלונית נסגרת לבד, והפוקוס חוזר לכפתור שלה */
  if (done || hotel?.getAttribute("aria-pressed") === "true") {
    const opener = document.querySelector(`#plan [data-choice="${openChoice}"]`);
    openChoice = "";
    syncStopChoices();
    opener?.focus({ preventScroll: true });
    if (opener && opener.getBoundingClientRect().top < 140) opener.scrollIntoView({ block: "center" });
  }
  /* אחרי שהמאזינים האחרים עדכנו את הבחירות */
  if (btn || hotel || e.target.closest("[data-pick], #picks-clear")) setTimeout(syncStopChoices);
});

/* כרטיס מסלול מעוצב: מפה עם קו מסלול שמצטייר, ושמירה כ־PDF או שיתוף. עוטף את renderPlan מ־plan.js */
/* פרטי קשר: שם וטלפון נשלחים יחד עם המסלול. השליחה עצמה יושבת ב־js/callback.js (rtLead).
   מוגדרים כאן למעלה כי מסלול שמור מצויר מיד עם טעינת הקובץ */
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
    /* כפתורי הוואטסאפ הכלליים בעמוד: כשיש מסלול הם שולחים אותו, וכשאין חוזרים להודעה הרגילה */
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
    /* אותה בדיקת פרטים לשני כפתורי השליחה. route_sent נספר רק כשהוואטסאפ באמת נפתח */
    const showMissing = (missing) => {
      const box = $("rc-details");
      box.querySelector(".rc-d-err").textContent = `חסר: ${missing.join(", ")}`;
      box.scrollIntoView({ behavior: "smooth", block: "center" });
      box.querySelector("button,input,select")?.focus({ preventScroll: true });
    };
    /* בוואטסאפ אין צורך בשם וטלפון: הם מגיעים עם ההודעה עצמה */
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

/* שינוי סדר היעדים בכרטיס: גרירה בעכבר או באצבע, כפתורי חצים ומקשי חצים */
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
    /* במגע גוררים רק מהידית, כדי שאפשר יהיה לגלול את העמוד מעל הרשימה */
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
    /* היעד מחליף מקום עם שכן כשהוא עובר את אמצע השורה שלו */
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

/* השלמת מסלול: יש מסלול וכל פרטי החובה מולאו. נספר פעם אחת בביקור */
function checkComplete() {
  if (plan.length && !missingTripDetails().length && once("rt_complete"))
    track("route_complete", { route_code: routeCode, route_type: routeType() });
}
/* פרטי נסיעה חובה לפני שליחה, גם במסלול שנבנה ידנית בלי השאלון */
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
  /* מציגים רק את מה שעוד לא נענה בשאלון, כדי לא לשאול את הלקוח פעמיים. שם וטלפון תמיד מוצגים */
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


/* שליחת המסלול */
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
    /* אם משנים את המסלול אחרי השליחה, הכפתור נבנה מחדש ואפשר לשלוח את הגרסה המעודכנת */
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
/* areas.js */
/* מדריך אזורים: איפה לישון בכל יעד ולמי זה מתאים (הנתונים ב־js/data/areas.js) */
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
/* guide-links.js */
/* קיצורי דרך למדריכי היעד המלאים (למשל /phuket/), לפי היעדים שיש להם מדריך ב־js/data/guides.js */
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
/* main.js */
/* קרדיטים, מפה והפעלה ראשונית */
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
/* קישור ישיר לשאלון (למשל ממודעה) או חזרה באמצע: השאלון נפתח מיד */
if (location.hash === "#quiz" || step > 0 || A[0] != null) {
  $("qbox").hidden = false;
  $("start-quiz").setAttribute("aria-expanded", "true");
}
renderFilters();
renderCards();
/* לשונית הכשר במובייל: רק היעד הראשון פתוח, והשאר נפתחים בלחיצה */
if (matchMedia("(max-width: 760px)").matches)
  document.querySelectorAll("#kosher .guide-library > details[open]").forEach((d, i) => {
    if (i > 0) d.open = false;
  });
;
/* navigation.js */
/* ניווט בין נושאי המדריך בעמוד הראשי (הלשוניות שב־.guide-nav) */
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
  /* בתפריט הנגלל במובייל: מסתירים את החץ כשמגיעים לסוף */
  const nav = links[0].parentElement;
  const markEnd = () => nav.classList.toggle("at-end", Math.abs(nav.scrollLeft) + nav.clientWidth >= nav.scrollWidth - 12);
  nav.addEventListener("scroll", markEnd, { passive: true });
  addEventListener("resize", markEnd);
  markEnd();
  addEventListener("hashchange", showSection);
  /* לחיצה חוזרת על קישור לנושא שכבר פתוח לא מפעילה hashchange, אז גוללים אליו ידנית */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.hash.length > 1 && a.hash === location.hash) showSection();
  });
  showSection();
}
;
/* hero-logo.js */
/* מיקום הלוגו על תמונת הפתיחה */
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
  };
  new ResizeObserver(positionLogo).observe(hero);
  positionLogo();
}
;
/* effects.js */
/* אנימציות עדינות בגלילה. מכבד הגדרת "הפחתת תנועה" של המכשיר. */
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
/* פרלקסה עדינה בתמונת הפתיחה */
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
