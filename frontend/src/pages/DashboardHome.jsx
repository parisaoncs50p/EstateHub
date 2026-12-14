import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import DashboardCard from "../components/dashboard/DashboardCard";
import { getMyProperties } from "../services/api";
import { useLanguage } from "../context/LanguageContext";

function DashboardHome() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [count, setCount] = useState(null);
  useEffect(() => {
    let active = true;
    getMyProperties().then(result => { if (active) setCount(result.count ?? result.data?.length ?? 0); })
      .catch(error => { if (active) toast.error(error.message || t("loadingProperties")); });
    return () => { active = false; };
  }, []);
  let favoriteCount = 0;
  try { favoriteCount = JSON.parse(localStorage.getItem("favorites") || "[]").length; } catch { favoriteCount = 0; }
  return <>
    <h1 className="mb-8 text-4xl font-black">{t("dashboardTitle")}</h1>
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <button onClick={() => navigate("/dashboard/properties")} className="text-right"><DashboardCard title={t("myListings")} value={count === null ? "…" : count} color="amber"/></button>
      <button onClick={() => navigate("/favorites")} className="text-right"><DashboardCard title={t("favorites")} value={favoriteCount} color="red"/></button>
      <DashboardCard title={t("accountStatus")} value={t("activeStatus")} color="green"/>
    </div>
    <p className="mt-8 rounded-2xl bg-white p-6 leading-8 text-slate-600">{t("dashboardHint")}</p>
  </>;
}
export default DashboardHome;
