import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import sampleProperties from '../../data/properties';
import { getProperties } from '../../services/api';
import { mapProperty } from '../../lib/propertyMapper';
import PropertyCard from './PropertyCard';
import PropertySection from './PropertySection';
import { useLanguage } from '../../context/LanguageContext';

function FeaturedProperties() {
  const { t } = useLanguage();
  const [properties, setProperties] = useState(sampleProperties);
  useEffect(() => {
    let active = true;
    getProperties().then(result => { if (active) setProperties((result.data || []).slice(0, 6).map(mapProperty)); }).catch(() => {});
    return () => { active = false; };
  }, []);
  return <PropertySection badge={t("featuredBadge")} title={t("featuredTitle")} description={t("featuredDescription")}>
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {properties.map(property => <PropertyCard key={property.id} property={property}/>)}
    </div>
    <div className="mt-14 text-center"><Link to="/properties" className="inline-block rounded-2xl bg-slate-900 px-10 py-4 text-lg font-bold text-white transition hover:bg-amber-500">{t("viewAll")}</Link></div>
  </PropertySection>;
}
export default FeaturedProperties;
