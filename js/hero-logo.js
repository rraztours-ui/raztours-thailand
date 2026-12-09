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
