/* קוד קטן לעמודים שנבנים (מדריכי יעד, עמודי נושא וכתבות). נטען מתוך tools/page-head.html.
   הערה: מדיניות האבטחה של האתר (CSP) חוסמת סקריפטים בתוך ה־HTML, ולכן כל קוד חייב לשבת בקובץ. */
{
  /* הסרגל התחתון מוסתר כל עוד רואים את ההזמנה לבניית מסלול שבראש העמוד, כדי שלא יופיעו שני כפתורים זהים */
  const plan = document.querySelector(".g-plan"), dock = document.querySelector(".g-dock");
  if (plan && dock && "IntersectionObserver" in window)
    new IntersectionObserver(([e]) => dock.classList.toggle("is-hidden", e.isIntersecting)).observe(plan);
}
