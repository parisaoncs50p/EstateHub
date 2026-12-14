# راه‌اندازی EstateHub با Supabase و Cloudinary

## ۱. تنظیم Supabase

در داشبورد Supabase:
- از Authentication → Sign In / Providers مطمئن شوید **Email فعال** است.
- در Authentication → URL Configuration مقدار Site URL را برای توسعه `http://localhost:5173` بگذارید و همین آدرس را در Redirect URLs نیز اضافه کنید.
- تأیید ایمیل (Confirm email) روشن باشد؛ پس از ثبت‌نام، کاربر باید لینک ایمیل را باز کند.
- از Project Settings → API، Project URL و کلید Publishable را بردارید.
- کلید Secret را فقط برای بک‌اند استفاده کنید؛ هرگز آن را در فایل frontend یا کد مرورگر قرار ندهید.

## ۲. ساخت جداول دیتابیس

فایل `backend/supabase-schema.sql` را در SQL Editor پروژه Supabase باز و کامل اجرا کنید. این فایل جدول‌های `profiles`، `properties` و `favorites`، ایندکس‌ها، سیاست‌های RLS و ساخت پروفایل اولیه را می‌سازد.

## ۳. تنظیم متغیرهای محیطی

از فایل‌های نمونه کپی بگیرید:
- `frontend/.env.example` → `frontend/.env`
- `backend/.env.example` → `backend/.env`

مقادیر واقعی Supabase و Cloudinary را وارد کنید. مقدار `SUPABASE_SERVICE_ROLE_KEY` فقط در `backend/.env` قرار می‌گیرد. هیچ‌یک از فایل‌های `.env` را در GitHub بارگذاری نکنید.

## ۴. اجرای محلی

دو ترمینال جدا باز کنید.

ترمینال بک‌اند:
```bash
cd backend
npm install
npm run dev
```

ترمینال فرانت‌اند:
```bash
cd frontend
npm install
npm run dev
```

سایت: `http://localhost:5173`  
سلامت API: `http://localhost:5000/health`

## ۵. مسیر ورود و ثبت آگهی

1. از صفحه ثبت‌نام با ایمیل و رمز عبور حساب بسازید.
2. لینک تأیید Supabase را از ایمیل باز کنید.
3. با همان ایمیل و رمز عبور وارد شوید.
4. به پنل کاربری → ثبت آگهی بروید؛ حداقل یک تصویر و نقطه روی نقشه انتخاب کنید.
5. تصویرها در Cloudinary بارگذاری و URL آنها همراه مشخصات در Supabase ذخیره می‌شود.

## ۶. نکات امنیتی و استقرار

- کلید Secret/Service Role و رمز Cloudinary فقط روی سرور نگهداری شوند.
- در استقرار، `CLIENT_URLS` را با دامنه واقعی سایت جایگزین کنید.
- برای بک‌اند متغیرهای محیطی را در سرویس میزبانی تنظیم کنید؛ فایل `.env` را آپلود نکنید.
- این نسخه به Supabase متصل می‌شود و MongoDB دیگر در مسیر ثبت آگهی استفاده نمی‌شود؛ داده‌های قدیمی MongoDB خودکار منتقل نمی‌شوند.
- قبل از انتشار عمومی، بازیابی رمز عبور، ایمیل‌های Auth، محدودسازی نرخ درخواست، سیاست‌های حذف فایل Cloudinary و آزمون نهایی روی دامنه واقعی را انجام دهید.
