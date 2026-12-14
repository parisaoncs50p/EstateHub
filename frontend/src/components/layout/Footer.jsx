
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import Logo from "../common/Logo";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function Footer() {
  const { t, language } = useLanguage();
  return (
    <footer className="bg-slate-950 text-white">

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">

          {/* ستون اول */}

          <div>

            <Logo />

            <p className="mt-6 leading-8 text-slate-400">
              {t("aboutText")}
            </p>

            <div className="mt-8 flex gap-4">

              <button className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 transition hover:bg-amber-500">
                <FaInstagram />
              </button>

              <button className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 transition hover:bg-amber-500">
                <FaFacebookF />
              </button>

              <button className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 transition hover:bg-amber-500">
                <FaLinkedinIn />
              </button>

            </div>

          </div>

          {/* ستون دوم */}

          <div>

            <h3 className="text-xl font-black">
              {t("quickAccess")}
            </h3>

            <ul className="mt-6 space-y-4 text-slate-400">

              <li><Link to="/" className="transition hover:text-amber-400">{t("home")}</Link></li>

              <li><Link to="/properties" className="transition hover:text-amber-400">{t("properties")}</Link></li>

              <li><Link to="/dashboard/add-property" className="transition hover:text-amber-400">{t("add")}</Link></li>

              <li><Link to="/contact" className="transition hover:text-amber-400">{t("contact")}</Link></li>

            </ul>

          </div>

          {/* ستون سوم */}

          <div>

            <h3 className="text-xl font-black">{t("services")}</h3>

            <ul className="mt-6 space-y-4 text-slate-400">

              <li>{t("buyProperty")}</li>

              <li>{t("sellProperty")}</li>

              <li>{t("rentProperty")}</li>

              <li>{t("consultation")}</li>

            </ul>

          </div>

          {/* ستون چهارم */}

          <div>

            <h3 className="text-xl font-black">
              {t("contact")}
            </h3>

            <div className="mt-6 space-y-5 text-slate-400">

              <div className="flex items-center gap-3">

                <Phone size={18} />

                <span dir="ltr">021-88888888</span>

              </div>

              <div className="flex items-center gap-3">

                <Mail size={18} />

                <span dir="ltr">info@estatehub.ir</span>

              </div>

              <div className="flex items-start gap-3">

                <MapPin size={18} />

                <span>{language === "en" ? "Malayer, Motahari Blvd" : language === "ar" ? "ملاير، شارع مطهري" : "ملایر، بلوار مطهری"}</span>

              </div>

            </div>

          </div>

        </div>

        <div className="mt-20 border-t border-slate-800 pt-8 text-center text-slate-500">

          © 2026 EstateHub — {t("copyright")}

        </div>

      </div>

    </footer>
  );
}

export default Footer;