import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('فقط فایل‌های تصویری مجاز هستند.'), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { files: 10, fileSize: 10 * 1024 * 1024 },
});

export default upload;
