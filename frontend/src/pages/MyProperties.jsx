import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import DeletePropertyModal from '../components/dashboard/DeletePropertyModal';
import { Eye, Heart, Pencil, Trash2, MapPin } from 'lucide-react';
import { deleteProperty, getMyProperties } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

function MyProperties() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [properties, setProperties] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const load = async () => {
    try { const result = await getMyProperties(); setProperties(result.data || []); }
    catch (error) { toast.error(error.message || 'دریافت آگهی‌ها ناموفق بود.'); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const handleDelete = async () => {
    if (!selectedId) return;
    try {
      await deleteProperty(selectedId);
      setProperties(items => items.filter(item => item.id !== selectedId));
      toast.success(t("listingDeleted"));
    } catch (error) { toast.error(error.message || 'حذف آگهی ناموفق بود.'); }
    finally { setSelectedId(null); }
  };
  if (loading) return <p className="p-8">{t("loadingProperties")}</p>;
  return <div>
    <div className="mb-8 flex items-center justify-between"><h1 className="text-4xl font-black">{t("myListings")}</h1><span className="rounded-full bg-amber-100 px-5 py-2 font-bold text-amber-600">{properties.length} آگهی</span></div>
    {!properties.length ? <div className="rounded-3xl bg-white p-12 text-center shadow"><p className="text-xl font-bold">{t("emptyListings")}</p><button onClick={() => navigate('/dashboard/add-property')} className="mt-5 rounded-xl bg-slate-900 px-6 py-3 text-white">{t("addFirstListing")}</button></div> : <div className="space-y-6">{properties.map(item => <div key={item.id} className="overflow-hidden rounded-3xl bg-white shadow-lg"><div className="flex flex-col md:flex-row"><img src={item.images?.[0] || '/favicon.svg'} alt={item.title} className="h-60 w-full object-cover md:w-80"/><div className="flex flex-1 flex-col justify-between p-6"><div><h2 className="mb-3 text-2xl font-black">{item.title}</h2><div className="mb-3 flex items-center gap-2 text-slate-500"><MapPin size={18}/>{item.city}</div><p className="text-xl font-black text-amber-500">{Number(item.price || 0).toLocaleString('fa-IR')} تومان</p></div><div className="mt-6 flex justify-end gap-3"><button onClick={() => navigate(`/dashboard/edit-property/${item.id}`)} className="rounded-xl bg-blue-500 px-5 py-3 text-white"><Pencil size={18}/></button><button onClick={() => setSelectedId(item.id)} className="rounded-xl bg-red-500 px-5 py-3 text-white"><Trash2 size={18}/></button></div></div></div></div>)}</div>}
    <DeletePropertyModal open={selectedId !== null} onClose={() => setSelectedId(null)} onDelete={handleDelete}/>
  </div>;
}
export default MyProperties;
