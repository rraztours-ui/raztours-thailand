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
