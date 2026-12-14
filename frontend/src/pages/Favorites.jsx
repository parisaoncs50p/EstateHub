import { useEffect, useState } from "react";
import PropertyCard from "../components/property/PropertyCard";
import sampleProperties from "../data/properties";
import { getProperties } from "../services/api";
import { mapProperty } from "../lib/propertyMapper";
import { useLanguage } from "../context/LanguageContext";

function Favorites() {
  const { language } = useLanguage();
  const copy = { fa: ["❤️ املاک مورد علاقه", "هنوز هیچ ملکی ذخیره نکرده‌ای.", "روی آیکون قلب هر آگهی کلیک کن تا اینجا نمایش داده شود."], en: ["❤️ Favorite properties", "You have not saved any properties yet.", "Click the heart on a listing to save it here."], ar: ["❤️ العقارات المفضلة", "لم تحفظ أي عقار بعد.", "اضغط على رمز القلب في الإعلان لحفظه هنا."] }[language];
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("favorites") || "[]"); }
    catch { return []; }
  });
  const [properties, setProperties] = useState(sampleProperties);
  useEffect(() => {
    let active = true;
    getProperties().then(result => { if (active) setProperties((result.data || []).map(mapProperty)); }).catch(() => {});
    const sync = () => {
      try { setFavorites(JSON.parse(localStorage.getItem("favorites") || "[]")); } catch { setFavorites([]); }
    };
    window.addEventListener("favoritesChanged", sync);
    return () => { active = false; window.removeEventListener("favoritesChanged", sync); };
  }, []);
  const favoriteProperties = properties.filter(property => favorites.some(id => String(id) === String(property.id)));
  return <section className="min-h-screen bg-slate-100 py-16 pt-32"><div className="mx-auto max-w-7xl px-6">
    <h1 className="mb-10 text-4xl font-black">{copy[0]}</h1>
    {favoriteProperties.length === 0 ? <div className="rounded-3xl bg-white p-16 text-center shadow-lg"><h2 className="text-3xl font-black text-slate-700">{copy[1]}</h2><p className="mt-5 text-slate-500">{copy[2]}</p></div> : <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">{favoriteProperties.map(property => <PropertyCard key={property.id} property={property}/>)}</div>}
  </div></section>;
}
export default Favorites;
