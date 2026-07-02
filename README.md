# 🎬 MovieHub - اپلیکیشن نمایش فیلم و سریال

یک اپلیکیشن مدرن و ریسپانسیو برای نمایش فیلم‌ها و سریال‌ها، ساخته شده با Next.js و React. این پروژه شامل قابلیت‌های جستجو، فیلتر، صفحه‌بندی، تم روشن/تاریک و علاقه‌مندی‌ها است.

---

## 🛠️ تکنولوژی‌های استفاده شده

- Next.js 15 (App Router)
- React 19
- Bootstrap 5
- Context API
- Swiper.js
- json-server
- LocalStorage

---

## ✨ قابلیت‌های پروژه

- نمایش لیست فیلم‌ها با صفحه‌بندی (Pagination)
- جستجوی پیشرفته (بدون حساسیت به حروف بزرگ/کوچک)
- فیلتر بر اساس ژانر، نوع (فیلم/سریال/انیمیشن) و امتیاز
- صفحه‌ی جزئیات هر فیلم با نمایش فیلم‌های مشابه
- تم روشن و تاریک (Light/Dark Mode)
- افزودن به علاقه‌مندی‌ها (ذخیره در LocalStorage)
- طراحی کاملاً ریسپانسیو (مناسب برای موبایل، تبلت و دسکتاپ)
- بارگذاری بهینه‌ی تصاویر با next/image

---

## 📁 ساختار پروژه

```

moviehub/
├── app/
│   ├── api/                 # Route Handler برای json-server
│   ├── favourites/          # صفحه‌ی علاقه‌مندی‌ها
│   ├── filter-movie/        # صفحه‌ی فیلتر
│   ├── movies/[title]/      # صفحه‌ی جزئیات فیلم (SSG)
│   ├── layout.js            # Layout اصلی
│   ├── page.js              # صفحه‌ی اصلی (خانه)
│   └── globals.css          # استایل‌های سراسری
├── public/
│   └── images/              # تصاویر فیلم‌ها
├── src/
│   └── Components/
│       ├── Context/         # Context API (FavContext, ThemeContext)
│       ├── Hooks/           # Custom Hooks (useLocalStorage)
│       ├── Layout/          # Header و Footer
│       └── Modules/         # کامپوننت‌های اصلی (MovieDetails, HomePage, ...)
├── db.json              # دیتابیس json-server
├── .gitignore
├── next.config.js       
├── package.json
└── README.md

```

---

## 🚀 راه‌اندازی و اجرا (مرحله به مرحله)

### پیش‌نیازها
- Node.js نسخه 18 یا بالاتر
- npm یا yarn

---

### ۱. کلون کردن پروژه

```bash
git clone https://github.com/[username]/moviehub.git
cd moviehub
```

---

۲. نصب وابستگی‌ها (Dependencies)

```bash
npm install
```

---

۳. اجرای json-server (شبیه‌سازی Backend)

پروژه از json-server برای شبیه‌سازی API استفاده می‌کند.
دیتابیس در فایل db.json قرار دارد.

اجرای json-server:

```bash
npx json-server --watch db.json --port 3000
```

نکته: json-server باید روی پورت 3000 اجرا شود.
اگه پورت 3000 توسط پروژه‌ی Next.js اشغال شده، می‌توانید پورت json-server را تغییر دهید.
---

۴. اجرای پروژه Next.js

پروژه را در یک ترمینال مجزا اجرا کنید:

```bash
npm run dev
```

سپس آدرس زیر را در مرورگر باز کنید:

```
http://localhost:3000
```

توجه: چون json-server روی پورت 3000 اجرا می‌شود، پروژه Next.js به‌صورت خودکار روی پورت 3001 اجرا خواهد شد.
