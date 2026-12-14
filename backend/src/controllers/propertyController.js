import { supabaseAdmin } from '../config/supabase.js';
import { uploadImages } from '../services/cloudinaryUpload.js';

const columns = 'id, owner_id, title, description, price, city, location, latitude, longitude, bedrooms, bathrooms, parking, area, features, images, property_type, transaction_type, status, created_at, updated_at';

function toClient(row) {
  if (!row) return row;
  return {
    ...row,
    _id: row.id,
    propertyType: row.property_type,
    transactionType: row.transaction_type,
    createdAt: row.created_at,
    coordinates: { lat: row.latitude, lng: row.longitude },
  };
}

function numericValue(value, fallback = 0) {
  if (value === undefined || value === null || value === '') return fallback;
  const normalized = String(value).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٬,،\s]/g, '');
  const number = Number(normalized);
  return Number.isFinite(number) ? number : NaN;
}

function parseBody(body = {}) {
  const result = { ...body };
  for (const key of ['features', 'coordinates']) {
    if (typeof result[key] === 'string') {
      try { result[key] = JSON.parse(result[key]); } catch { result[key] = key === 'features' ? [result[key]] : {}; }
    }
  }
  const coordinates = result.coordinates || {};
  const mapped = {
    title: result.title,
    description: result.description || '',
    price: numericValue(result.price, NaN),
    city: result.city,
    location: result.location || null,
    latitude: coordinates.lat == null ? null : numericValue(coordinates.lat, null),
    longitude: coordinates.lng == null ? null : numericValue(coordinates.lng, null),
    bedrooms: numericValue(result.bedrooms, 0),
    bathrooms: numericValue(result.bathrooms, 0),
    parking: numericValue(result.parking, 0),
    area: numericValue(result.area, 0),
    features: Array.isArray(result.features) ? result.features : [],
    property_type: result.propertyType || result.property_type || 'apartment',
    transaction_type: result.transactionType || result.transaction_type,
    status: result.status || 'available',
  };
  return Object.fromEntries(Object.entries(mapped).filter(([, value]) => value !== undefined));
}

function validateProperty(data) {
  if (!data.title?.trim()) return 'عنوان آگهی الزامی است.';
  if (!data.city?.trim()) return 'شهر الزامی است.';
  if (!Number.isFinite(data.price) || data.price < 0) return 'قیمت معتبر نیست.';
  if (!Number.isFinite(data.area) || data.area < 0) return 'متراژ معتبر نیست.';
  if (![data.bedrooms, data.bathrooms, data.parking].every(value => Number.isInteger(value) && value >= 0)) return 'تعداد اتاق، حمام یا پارکینگ معتبر نیست.';
  if (!['apartment', 'villa', 'land', 'commercial'].includes(data.property_type)) return 'نوع ملک معتبر نیست.';
  if (!['sale', 'mortgage', 'rent'].includes(data.transaction_type)) return 'نوع معامله معتبر نیست.';
  return null;
}

async function uploadedUrls(files) {
  if (!files?.length) return [];
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    throw new Error('تنظیمات Cloudinary در backend/.env کامل نیست.');
  }
  const uploaded = await uploadImages(files);
  return uploaded.map((item) => item.secure_url);
}

export const getProperties = async (req, res) => {
  const { data, error } = await supabaseAdmin.from('properties').select(columns).eq('status', 'available').order('created_at', { ascending: false });
  if (error) return res.status(500).json({ success: false, message: 'خطا در دریافت آگهی‌ها', error: error.message });
  res.json({ success: true, count: data.length, data: data.map(toClient) });
};

export const getPropertyById = async (req, res) => {
  const { data, error } = await supabaseAdmin.from('properties').select(columns).eq('id', req.params.id).maybeSingle();
  if (error) return res.status(500).json({ success: false, message: 'خطا در دریافت ملک', error: error.message });
  if (!data) return res.status(404).json({ success: false, message: 'ملک مورد نظر یافت نشد' });
  res.json({ success: true, data: toClient(data) });
};

export const createProperty = async (req, res) => {
  try {
    const payload = parseBody(req.body);
    const validationError = validateProperty(payload);
    if (validationError) return res.status(400).json({ success: false, message: validationError });
    const images = await uploadedUrls(req.files);
    if (!images.length) return res.status(400).json({ success: false, message: 'حداقل یک تصویر برای آگهی انتخاب کنید.' });
    const { data, error } = await supabaseAdmin.from('properties').insert({ ...payload, images, owner_id: req.user.id }).select(columns).single();
    if (error) return res.status(400).json({ success: false, message: 'ثبت آگهی انجام نشد', error: error.message });
    res.status(201).json({ success: true, message: 'آگهی با موفقیت ثبت شد', data: toClient(data) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'خطا در ثبت آگهی', error: error.message });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const payload = parseBody(req.body);
    const validationError = validateProperty(payload);
    if (validationError) return res.status(400).json({ success: false, message: validationError });
    const images = await uploadedUrls(req.files);
    if (images.length) payload.images = images;
    payload.updated_at = new Date().toISOString();
    const { data, error } = await supabaseAdmin.from('properties').update(payload).eq('id', req.params.id).eq('owner_id', req.user.id).select(columns).maybeSingle();
    if (error) return res.status(400).json({ success: false, message: 'ویرایش آگهی انجام نشد', error: error.message });
    if (!data) return res.status(404).json({ success: false, message: 'آگهی یافت نشد یا متعلق به حساب شما نیست.' });
    res.json({ success: true, message: 'آگهی بروزرسانی شد', data: toClient(data) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'خطا در ویرایش آگهی', error: error.message });
  }
};

export const deleteProperty = async (req, res) => {
  const { data, error } = await supabaseAdmin.from('properties').delete().eq('id', req.params.id).eq('owner_id', req.user.id).select('id').maybeSingle();
  if (error) return res.status(500).json({ success: false, message: 'خطا در حذف آگهی', error: error.message });
  if (!data) return res.status(404).json({ success: false, message: 'آگهی یافت نشد یا متعلق به حساب شما نیست.' });
  res.json({ success: true, message: 'آگهی حذف شد' });
};

export const searchProperties = async (req, res) => {
  try {
    const { q, minPrice, maxPrice, propertyType, bedrooms, city } = req.query;
    let query = supabaseAdmin.from('properties').select(columns).eq('status', 'available').order('created_at', { ascending: false });
    if (q) {
      const safeQuery = String(q).slice(0, 100).replace(/[(),.%]/g, ' ').trim();
      if (safeQuery) query = query.or(`title.ilike.%${safeQuery}%,description.ilike.%${safeQuery}%,city.ilike.%${safeQuery}%`);
    }
    if (city) query = query.ilike('city', `%${city}%`);
    if (minPrice) query = query.gte('price', Number(minPrice));
    if (maxPrice) query = query.lte('price', Number(maxPrice));
    if (propertyType) query = query.eq('property_type', propertyType);
    if (bedrooms) query = query.eq('bedrooms', Number(bedrooms));
    const { data, error } = await query;
    if (error) return res.status(500).json({ success: false, message: 'خطا در جستجوی املاک', error: error.message });
    res.json({ success: true, count: data.length, data: data.map(toClient) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'خطا در جستجوی املاک', error: error.message });
  }
};

export const getMyProperties = async (req, res) => {
  const { data, error } = await supabaseAdmin.from('properties').select(columns).eq('owner_id', req.user.id).order('created_at', { ascending: false });
  if (error) return res.status(500).json({ success: false, message: 'خطا در دریافت آگهی‌های شما', error: error.message });
  res.json({ success: true, count: data.length, data: data.map(toClient) });
};
