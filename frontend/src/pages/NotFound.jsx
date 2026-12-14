
import { useLanguage } from "../context/LanguageContext";

function NotFound() {
  const { language } = useLanguage();
  const message = language === "en" ? "The page you requested could not be found." : language === "ar" ? "تعذر العثور على الصفحة المطلوبة." : "{message}";
  return (
    <div className="flex min-h-screen items-center justify-center">

      <div className="text-center">

        <h1 className="text-8xl font-black">
          404
        </h1>

        <p className="mt-6 text-2xl">
          {message}
        </p>

      </div>

    </div>
  );
}

export default NotFound;