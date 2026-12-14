import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 5000;

if (!process.env.SUPABASE_URL || !(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY)) {
  console.error('Missing SUPABASE_URL or Supabase server secret key in backend/.env');
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`EstateHub API running at http://localhost:${PORT}`);
});
