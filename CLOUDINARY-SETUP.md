# تنظیم Cloudinary برای EstateHub

1. در Cloudinary یک حساب بسازید و از Dashboard مقدارهای Cloud Name، API Key و API Secret را بردارید.
2. در `backend/.env` این مقادیر را تنظیم کنید:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

3. این مقادیر فقط در بک‌اند قرار می‌گیرند؛ API Secret را در فرانت‌اند، GitHub یا پیام‌ها قرار ندهید.
4. فرم ثبت آگهی عکس‌ها را با فیلد `images` می‌فرستد. بک‌اند با Multer فایل‌ها را در حافظه دریافت می‌کند، آنها را در Cloudinary آپلود می‌کند و URL امن تصویرها را در ستون `images` جدول `properties` در Supabase ذخیره می‌کند.

در Railway یا سرویس میزبانی دیگر، همین متغیرها را در بخش Environment Variables بک‌اند تعریف کنید. فایل `.env` را commit یا آپلود نکنید.
