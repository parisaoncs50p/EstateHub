
import PropertyFilter from "../components/property/PropertyFilter";
import PropertyGrid from "../components/property/PropertyGrid";
import usePropertyFilter from "../hooks/usePropertyFilter";
import { useLanguage } from "../context/LanguageContext";

function Properties() {
  const { t } = useLanguage();
  const {
    search,
    setSearch,

    city,
    setCity,

    type,
    setType,

    filteredProperties,
    loading,
    loadError,
  } = usePropertyFilter();

  return (
    <section className="min-h-screen bg-slate-100 pt-36 pb-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16">

          <h1 className="text-5xl font-black text-slate-900">
            {t("allProperties")}
          </h1>

          <p className="mt-4 text-lg text-slate-500">
            {t("latest")}
          </p>

        </div>

        <PropertyFilter
          search={search}
          setSearch={setSearch}

          city={city}
          setCity={setCity}

          type={type}
          setType={setType}
        />

        {loadError && <p className="mb-5 rounded-xl bg-amber-50 p-4 text-amber-800">{t("serverFallback")}</p>}
        <div className="mt-14">
          {loading ? <p className="rounded-2xl bg-white p-8 text-center">{t("loading")}</p> : filteredProperties.length ? <PropertyGrid properties={filteredProperties} /> : <p className="rounded-2xl bg-white p-8 text-center text-slate-500">{t("noProperties")}</p>}

        </div>

      </div>
    </section>
  );
}

export default Properties;