import { supabase } from '../lib/supabase';
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

async function request(path, options = {}) {
  const { data: { session } = {}, error: sessionError } = supabase ? await supabase.auth.getSession() : {};
  if (sessionError) throw new Error('دریافت نشست کاربری ناموفق بود؛ دوباره وارد شوید.');
  const headers = new Headers(options.headers || {});
  if (session?.access_token) headers.set('Authorization', `Bearer ${session.access_token}`);
  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) throw new Error('برای انجام این کار وارد حساب کاربری شوید. اگر وارد هستید، یک‌بار خارج و دوباره وارد شوید.');
  if (!response.ok) {
    const detail = data.error && data.error !== data.message ? ` — ${data.error}` : '';
    throw new Error(`${data.message || 'خطا در ارتباط با سرور'}${detail} (${response.status})`);
  }
  return data;
}
export const createProperty = (formData) => request('/api/properties', { method: 'POST', body: formData });
export const getProperties = () => request('/api/properties');
export const searchProperties = (params = {}) => {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== '' && value != null));
  return request(`/api/properties/search${query.size ? `?${query}` : ''}`);
};
export const getMyProperties = () => request('/api/properties/mine');
export const getPropertyById = (id) => request(`/api/properties/${id}`);
export const updateProperty = (id, formData) => request(`/api/properties/${id}`, { method: 'PUT', body: formData });
export const deleteProperty = (id) => request(`/api/properties/${id}`, { method: 'DELETE' });
