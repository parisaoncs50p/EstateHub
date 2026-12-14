import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

let authClient;
function getAuthClient() {
  if (authClient) return authClient;
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !serviceKey) return null;
  authClient = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return authClient;
}

export default async function requireAuth(req, res, next) {
  try {
    const client = getAuthClient();
    if (!client) return res.status(503).json({ success: false, message: 'تنظیمات احراز هویت Supabase در backend/.env کامل نیست.' });
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ success: false, message: 'برای انجام این کار وارد حساب کاربری شوید.' });
    const { data, error } = await client.auth.getUser(token);
    if (error || !data?.user) return res.status(401).json({ success: false, message: 'نشست کاربری معتبر نیست؛ دوباره وارد شوید.' });
    req.user = data.user;
    next();
  } catch (error) {
    console.error('Authentication middleware error:', error.message);
    res.status(401).json({ success: false, message: 'احراز هویت انجام نشد؛ دوباره وارد شوید.' });
  }
}
