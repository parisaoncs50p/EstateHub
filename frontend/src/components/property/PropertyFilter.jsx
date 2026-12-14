import { useLanguage } from "../../context/LanguageContext";

function PropertyFilter({
  search,
  setSearch,

  city,
  setCity,

  type,
  setType,
}) {
  const { t } = useLanguage();
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg">

      <h2 className="mb-8 text-3xl font-black text-slate-800">
        {t("searchProperty")}
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder={t("searchPlaceholder")}
          className="rounded-2xl border border-slate-200 p-4 outline-none focus:border-amber-500"
        />

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="rounded-2xl border border-slate-200 p-4 outline-none focus:border-amber-500"
        >
          <option value="">{t("allCities")}</option>

          <option>تهران</option>

          <option>رامسر</option>

          <option>اصفهان</option>

          <option>شیراز</option>

          <option>کیش</option>

        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-2xl border border-slate-200 p-4 outline-none focus:border-amber-500"
        >
          <option value="">{t("allTypes")}</option>

          <option>{t("sale")}</option>

          <option>{t("rent")}</option>

          <option>{t("mortgage")}</option>

        </select>

        <button
          className="rounded-2xl bg-amber-500 font-bold text-white"
        >
          {t("search")}
        </button>

      </div>

    </div>
  );
}

export default PropertyFilter;