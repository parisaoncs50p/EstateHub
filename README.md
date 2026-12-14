# EstateHub

سامانه آگهی املاک با React + Vite + Tailwind در فرانت‌اند، Express در بک‌اند، Supabase Auth/PostgreSQL برای کاربران و آگهی‌ها و Cloudinary برای تصاویر.

برای راه‌اندازی کامل، فایل `SETUP-SUPABASE.md` را دنبال کنید. ساختار دیتابیس در `backend/supabase-schema.sql` قرار دارد.

- Frontend: `cd frontend && npm install && npm run dev`
- Backend: `cd backend && npm install && npm run dev`
- API health: `http://localhost:5000/health`

کلید تغییر زبان فارسی/انگلیسی/عربی، جهت متن، افکت‌های ورود عناصر هنگام اسکرول و پارالاکس ملایم صفحه اصلی اضافه شده است. ترجمه بخش‌های اصلی (ناوبری، خانه، فهرست املاک و ورود/ثبت‌نام) فعال است؛ برخی صفحات قدیمی و توضیحات فرعی هنوز فارسی هستند.

هرگز فایل‌های `.env` یا کلیدهای Secret را در مخزن Git قرار ندهید.
