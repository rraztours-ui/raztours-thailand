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
