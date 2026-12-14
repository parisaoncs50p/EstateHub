import express from 'express';
import cors from 'cors';
import propertyRoutes from './routes/propertyRoutes.js';

const app = express();

const allowedOrigins = (process.env.CLIENT_URLS || 'http://localhost:5173,http://127.0.0.1:5173').split(',').map(value => value.trim());
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origin is not allowed by CORS'));
} }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => res.json({ success: true, service: 'EstateHub API', status: 'ok' }));

app.get('/', (req, res) => {
  res.json({ success: true, message: 'EstateHub Backend API is Running 🚀' });
});

app.use('/api/properties', propertyRoutes);

app.use((err, req, res, next) => {
  if (err?.name === 'MulterError' || err?.message?.includes('فقط فایل‌های تصویری')) {
    return res.status(400).json({ success: false, message: err.message });
  }
  console.error(err);
  res.status(500).json({ success: false, message: 'خطای داخلی سرور', error: err.message });
});

export default app;
