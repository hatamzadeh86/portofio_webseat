# سایت رزومه شما

یک سایت رزومه/پورتفولیوی شیشه‌ای (glassmorphism) با HTML/CSS/JS خالص — بدون نیاز به فریم‌ورک یا بیلد.

## ساختار فایل‌ها
```
portfolio/
├── index.html          ساختار صفحه
├── style.css           استایل و انیمیشن‌ها
├── script.js           محتوای سایت + منطق نمایش (اینجا رو ویرایش کن)
├── assets/
│   ├── profile-placeholder.svg
│   ├── profile.jpg              ← عکس خودت رو با همین اسم اینجا بذار
│   ├── resume.pdf               ← رزومه‌ت رو (اختیاری) اینجا بذار
│   └── projects/
│       ├── project-1-placeholder.svg
│       ├── project-2-placeholder.svg
│       └── project-3-placeholder.svg
```

## چطور محتوا رو ویرایش کنم؟
همه‌چیز (اسم، نقش‌ها، درباره من، مهارت‌ها، پروژه‌ها، شبکه‌های اجتماعی) در
بالای فایل `script.js` داخل آبجکت `siteData` قرار داره. کافیه مقادیر رو
تغییر بدی؛ نیازی به تغییر بقیه کد نیست.

## چطور عکس/ویدیوی پروژه اضافه کنم؟
1. فایل عکس (`.jpg`/`.png`/`.webp`) یا ویدیو (`.mp4`) رو داخل پوشه
   `assets/projects/` کپی کن.
2. در `script.js`، در آرایه `siteData.projects`، یک آیتم جدید (یا همون
   آیتم موجود) رو ویرایش کن:
   ```js
   {
     title: "اسم پروژه",
     description: "توضیح کوتاه",
     media: "./assets/projects/اسم-فایل.jpg",   // یا .mp4
     type: "image",                              // یا "video"
     tags: ["React", "Node.js"],
     links: { demo: "https://...", github: "https://..." }
   }
   ```
3. برای عکس پروفایل، فایلت رو با اسم `profile.jpg` داخل `assets/` بذار
   و در `index.html` مسیر `src` عکس پروفایل رو به `./assets/profile.jpg`
   تغییر بده.

> نکته: ویدیوهای حجیم باعث کند شدن سایت روی گیت‌هاب پیجز میشن. بهتره
> ویدیوها رو کمتر از چند ده مگابایت نگه‌داری، یا به‌جاش لینک یوتیوب/ویمیو
> رو داخل `links.demo` بذاری.

## چطور روی GitHub Pages منتشرش کنم؟
1. یک ریپازیتوری جدید در گیت‌هاب بساز (یا از ریپازیتوری موجود استفاده کن).
   - اگه می‌خوای آدرس نهایی `https://USERNAME.github.io` باشه، اسم ریپو
     رو دقیقاً `USERNAME.github.io` بذار.
   - اگه اسم دیگه‌ای بذاری، آدرس نهایی میشه:
     `https://USERNAME.github.io/اسم-ریپو`
2. تمام فایل‌های این پوشه (`index.html`, `style.css`, `script.js`,
   `assets/`) رو داخل ریشه همون ریپو push کن:
   ```bash
   git init
   git add .
   git commit -m "اولین نسخه سایت رزومه"
   git branch -M main
   git remote add origin https://github.com/USERNAME/اسم-ریپو.git
   git push -u origin main
   ```
3. در گیت‌هاب برو به تنظیمات ریپو → **Settings → Pages**.
4. زیر «Build and deployment»، سورس رو روی
   **Deploy from a branch** بذار، برنچ `main` و پوشه `/ (root)` رو انتخاب کن، Save بزن.
5. بعد از حدود ۱ دقیقه، سایتت روی همون آدرسی که بالا گفتم فعال میشه.

## نکات فنی
- کل سایت با HTML/CSS/JS خالص ساخته شده، هیچ بیلدی لازم نیست.
- فونت‌ها از Google Fonts لود میشن (نیاز به اینترنت داره؛ آفلاین کار نمی‌کنه).
- انیمیشن‌ها `prefers-reduced-motion` رو رعایت می‌کنن.
- طراحی کاملاً واکنش‌گراست (موبایل، تبلت، دسکتاپ).
