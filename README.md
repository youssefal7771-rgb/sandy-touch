# لمسة ساندي · Sandy's Touch

صفحة واحدة (Landing page) لماركة ميكب صغيرة: عرض المنتجات والأسعار، والطلب على واتساب.
A single-page catalogue site for a small makeup brand, in Arabic and English, with WhatsApp ordering.

## الملفات · Files

```
index.html   الصفحة والتصميم · markup + styles
app.js       المنتجات، الترجمة، واللوجيك · products, translations, logic
assets/      صور المنتجات (SVG بتحتوي صورة JPEG) · product photos
```

## التعديل · Editing

كل حاجة مهمة موجودة في أول `app.js`:

- **رقم الواتساب** · WhatsApp number: `WHATSAPP_NUMBER` (صيغة دولية بدون `+`، مثال `201125293322`)
  و`WHATSAPP_DISPLAY` للرقم اللي يظهر على الصفحة.
- **المنتجات والأسعار** · Products and prices: مصفوفة `products` — كل منتج له صورة، سعر، واسم ووصف بالعربي والإنجليزي.
- **نصوص الصفحة** · Page copy: كائن `I18N` (نفس المفاتيح بالعربي والإنجليزي).

## اللغتين · Languages

زرار «ع / EN» في الهيدر بيغيّر اللغة والاتجاه (RTL/LTR) وبيحفظ الاختيار في `localStorage`.
الرابط `?lang=en` بيفتح النسخة الإنجليزية على طول.

## النشر · Deploy

موقع ثابت بدون build. على Vercel: Framework Preset = **Other**، Build Command فاضي، Output Directory = `.` (الجذر).

Local preview: `python3 -m http.server` من جوه الفولدر.

> ملاحظة: صور المنتجات محفوظة كملفات `.svg` جواها الصورة نفسها. لو عندك صور حقيقية، ارفعها في `assets/` وغيّر المسار في `products` جوه `app.js`.
> Note: the product images are `.svg` files that wrap the photo. To use real photos, upload them into `assets/` and change the path in the `products` array in `app.js`.

## الروابط · Links

- GitHub: https://github.com/youssefal7771-rgb/sandy-touch
- Live: https://sandy-touch.vercel.app
