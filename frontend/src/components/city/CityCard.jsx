
import { useLanguage } from "../../context/LanguageContext";

function CityCard({ city }) {
  const { language } = useLanguage();
  const cityNames = {
    "تهران": { en: "Tehran", ar: "طهران" },
    "مشهد": { en: "Mashhad", ar: "مشهد" },
    "شیراز": { en: "Shiraz", ar: "شيراز" },
    "اصفهان": { en: "Isfahan", ar: "أصفهان" },
    "کیش": { en: "Kish", ar: "كيش" },
    "رامسر": { en: "Ramsar", ar: "رامسر" },
  };
  const cityName = language === "fa" ? city.name : cityNames[city.name]?.[language] || city.name;
  const propertyLabel = language === "en" ? "properties" : language === "ar" ? "عقار" : "ملک";
  return (
    <div className="group relative overflow-hidden rounded-3xl shadow-xl cursor-pointer">

      <img
        src={city.image}
        alt={cityName}
        className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
      />

      {/* گرادیان */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/95 via-slate-900/40 to-transparent"></div>

      {/* اطلاعات */}
      <div className="absolute bottom-0 w-full p-7">

        <h3 className="text-3xl font-black text-white">
          {cityName}
        </h3>

        <p className="mt-2 text-white/90">
          {city.properties.toLocaleString()} {propertyLabel}
        </p>

      </div>

    </div>
  );
}

export default CityCard;