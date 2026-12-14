import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import sampleProperties from '../data/properties';
import { getProperties } from '../services/api';
import { mapProperty } from '../lib/propertyMapper';

function usePropertyFilter() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [properties, setProperties] = useState(sampleProperties);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [searchParams] = useSearchParams();
  const smartCity = searchParams.get('city') || '';
  const smartType = searchParams.get('type') || '';
  const category = searchParams.get('category') || '';

  useEffect(() => {
    let active = true;
    getProperties()
      .then(result => { if (active) { setProperties((result.data || []).map(mapProperty)); setLoadError(false); } })
      .catch(() => { if (active) setLoadError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filteredProperties = useMemo(() => properties.filter(property => {
    const keyword = search.trim().toLocaleLowerCase();
    const price = String(property.price || '');
    const matchSearch = !keyword || [property.title, property.city, property.type, property.area, property.bedrooms, price]
      .some(value => String(value ?? '').toLocaleLowerCase().includes(keyword));
    const matchCity = (!city || property.city === city) && (!smartCity || property.city === smartCity);
    const matchType = (!type || property.type === type) && (!smartType || property.type === smartType);
    const matchCategory = !category || property.category === category;
    return matchSearch && matchCity && matchType && matchCategory;
  }), [properties, search, city, type, smartCity, smartType, category]);

  return { search, setSearch, city, setCity, type, setType, filteredProperties, loading, loadError };
}
export default usePropertyFilter;
