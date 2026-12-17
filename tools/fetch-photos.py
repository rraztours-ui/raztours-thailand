"""מוריד תמונות חדשות לאתר לפי tools/photo-queue.json, מקטין אותן ושומר כ־JPEG.

כל שורה בתור: {"url": כתובת המקור, "path": היעד בתוך האתר, "width": רוחב מרבי בפיקסלים}.
תמונה שכבר קיימת ביעד לא יורדת שוב. הסקריפט רץ אוטומטית ב־GitHub (ראו .github/workflows/photos.yml)
בכל פעם שהתור משתנה. את הקרדיט והרישיון של כל תמונה רושמים בקובצי הנתונים שב־js/data.
"""
import io
import json
import pathlib
import sys
import time
import urllib.request

from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
AGENT = "RazToursThailandGuide/1.0 (https://thailand.raztours.co.il)"

failed = 0
for item in json.loads((ROOT / "tools" / "photo-queue.json").read_text(encoding="utf8")):
    target = ROOT / item["path"]
    if target.exists():
        continue
    try:
        request = urllib.request.Request(item["url"], headers={"User-Agent": AGENT})
        with urllib.request.urlopen(request, timeout=60) as response:
            image = Image.open(io.BytesIO(response.read()))
        image = ImageOps.exif_transpose(image).convert("RGB")
        width = min(item.get("width", 1000), image.width)
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
        target.parent.mkdir(parents=True, exist_ok=True)
        image.save(target, "JPEG", quality=80, optimize=True, progressive=True)
        print("saved", item["path"], image.size)
    except Exception as error:  # תמונה אחת שנכשלה לא עוצרת את השאר
        failed += 1
        print("FAILED", item["path"], error, file=sys.stderr)
    time.sleep(1)
sys.exit(1 if failed else 0)
