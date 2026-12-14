import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import sampleProperties from '../data/properties';
import { getPropertyById } from '../services/api';
import { mapProperty } from '../lib/propertyMapper';
import PropertyGallery from '../components/property/PropertyGallery';
import PropertyInfo from '../components/property/PropertyInfo';
import PropertyMap from '../components/property/PropertyMap';
import PropertyFeatures from '../components/property/PropertyFeatures';
import AgentCard from '../components/property/AgentCard';
import SimilarProperties from '../components/property/SimilarProperties';

function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(() => sampleProperties.find(item => String(item.id) === id) || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setProperty(sampleProperties.find(item => String(item.id) === id) || null);
    getPropertyById(id).then(result => {
      if (active) setProperty(mapProperty(result.data));
    }).catch(error => {
      if (active && Number.isNaN(Number(id))) toast.error(error.message || 'دریافت اطلاعات ملک ناموفق بود.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading && !property) return <div className="flex min-h-screen items-center justify-center">در حال دریافت اطلاعات ملک...</div>;
  if (!property) return <section className="flex min-h-screen flex-col items-center justify-center gap-5 bg-slate-100"><h1 className="text-3xl font-black">ملک پیدا نشد</h1><Link to="/properties" className="rounded-xl bg-slate-900 px-6 py-3 text-white">بازگشت به املاک</Link></section>;

  return <section className="bg-slate-100 py-14 pt-32"><div className="mx-auto max-w-7xl px-6">
    <div className="grid gap-10 lg:grid-cols-2"><div className="space-y-8"><PropertyGallery images={property.gallery || [property.image]}/><PropertyMap property={property}/></div><div className="space-y-8"><PropertyInfo property={property}/><AgentCard/></div></div>
    <div className="mt-10"><PropertyFeatures features={property.features || []}/></div>
    {typeof property.id === 'number' && <SimilarProperties currentId={property.id}/>}
  </div></section>;
}
export default PropertyDetails;
