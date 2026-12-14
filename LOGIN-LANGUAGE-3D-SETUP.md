# راهنمای تکمیل ورود، زبان و افکت‌های EstateHub

## ۱) تنظیمات لازم برای ورود واقعی

در فایل `frontend/.env` (کنار package.json فرانت‌اند) این متغیرها باید با مقادیر پروژه Supabase خودتان پر شوند:

```env
VITE_API_URL=http://localhost:5000
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
# اگر کلید قدیمی anon داری، می‌توانی به‌جای خط بالا این را تنظیم کنی:
# VITE_SUPABASE_ANON_KEY=YOUR_LEGACY_ANON_KEY
```

در فایل `backend/.env` (کنار package.json بک‌اند) این موارد لازم است:

```env
PORT=5000
CLIENT_URLS=http://localhost:5173,http://127.0.0.1:5173
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SECRET_KEY
# یا در نسخه جدید Supabase از کلید مخفی سرور استفاده کن:
# SUPABASE_SECRET_KEY=YOUR_NEW_SECRET_KEY
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

کلید `SUPABASE_SERVICE_ROLE_KEY` فقط در بک‌اند قرار می‌گیرد و هرگز نباید در فرانت‌اند، GitHub یا چت قرار داده شود. فایل‌های واقعی `.env` داخل ZIP قرار نگرفته‌اند تا اطلاعات محرمانه منتشر نشوند.

در داشبورد Supabase، بخش Authentication را بررسی کنید: اگر تأیید ایمیل روشن است، پس از ثبت‌نام باید لینک ایمیل را باز کنید؛ تا قبل از تأیید، ورود با پیام Email not confirmed رد می‌شود. در بخش URL Configuration نیز آدرس محلی `http://localhost:5173` و مسیر `http://localhost:5173/reset-password` را به Site URL / Redirect URLs اضافه کنید. مسیر دوم برای بازیابی رمز عبور استفاده می‌شود.

خطای `401 Unauthorized` برای مسیرهای محافظت‌شده مثل `/api/properties/mine` یا ثبت/ویرایش/حذف آگهی یعنی درخواست توکن معتبر ندارد. ابتدا در سایت وارد شوید و سپس دوباره عملیات را انجام دهید. مسیر عمومی `GET /api/properties` نباید نیاز به ورود داشته باشد.

## ۲) زبان‌ها

انتخاب زبان در هدر در حافظه مرورگر ذخیره می‌شود و جهت صفحه را نیز تغییر می‌دهد: فارسی و عربی راست‌چین، انگلیسی چپ‌چین. ترجمه‌های سراسری برای هدر، صفحه اصلی، ورود/ثبت‌نام، فوتر و صفحه فهرست املاک اضافه شده‌اند. بخش‌های اصلی هدر، خانه، جستجو، کارت‌های ملک، فوتر، ورود، ثبت‌نام، علاقه‌مندی‌ها و صفحه خطای ۴۰۴ ترجمه می‌شوند؛ برخی متن‌های جزئی در فرم ثبت آگهی، پنل کاربری و جزئیات ملک هنوز فارسی ثابت هستند و باید در مرحله بعد تکمیل شوند.

## ۳) افکت‌های عمق و اسکرول

برای صفحه اصلی، حرکت پارالاکس پس‌زمینه هنگام اسکرول حفظ و تنظیم شده است. کارت‌های ملک افکت عمق سه‌بعدی، حرکت ملایم در اسکرول و برجستگی تصویر هنگام hover دارند. انیمیشن‌ها با تنظیم `prefers-reduced-motion` کاربر سازگارند. این طراحی سه‌بعدی سبک است و از مدل سه‌بعدی سنگین WebGL استفاده نمی‌کند.

## ۴) اجرا

در دو ترمینال جداگانه اجرا کنید:

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

پس از تغییر فایل `.env`، سرورهای فرانت‌اند و بک‌اند را متوقف و دوباره اجرا کنید.
