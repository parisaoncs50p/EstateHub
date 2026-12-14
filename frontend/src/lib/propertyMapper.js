const categoryLabels = { apartment: 'آپارتمان', villa: 'ویلا', land: 'زمین', commercial: 'تجاری' };
const transactionLabels = { sale: 'فروش', mortgage: 'رهن', rent: 'اجاره' };

export function mapProperty(row) {
  const images = Array.isArray(row.images) ? row.images.filter(Boolean) : [];
  const numericPrice = Number(row.price || 0);
  return {
    ...row,
    id: row.id || row._id,
    _id: row.id || row._id,
    image: images[0] || '/favicon.svg',
    gallery: images.length ? images : ['/favicon.svg'],
    category: categoryLabels[row.propertyType || row.property_type] || row.category || 'ملک',
    type: transactionLabels[row.transactionType || row.transaction_type] || row.type || '',
    price: Number.isFinite(numericPrice) ? `${numericPrice.toLocaleString('fa-IR')} تومان` : String(row.price || ''),
    location: row.location && typeof row.location === 'object'
      ? row.location
      : { lat: row.coordinates?.lat ?? row.latitude ?? null, lng: row.coordinates?.lng ?? row.longitude ?? null },
  };
}
