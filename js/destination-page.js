/* כתובת ישנה destination.html?d=<קוד>: מעבירה לעמוד הקבוע של המדריך */
{
  const id = new URLSearchParams(location.search).get("d");
  if (GUIDE_SLUGS[id] && GUIDES[id]) location.replace(guideUrl(id));
  else location.replace("/#guides");
}
