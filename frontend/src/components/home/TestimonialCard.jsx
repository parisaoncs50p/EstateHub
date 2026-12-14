
import { Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function TestimonialCard({ testimonial }) {
  const { language } = useLanguage();
  const translated = {
    1: { name: { en: "Ali Rezaei", ar: "علي رضائي" }, city: { en: "Tehran", ar: "طهران" }, text: { en: "I found the home I wanted in less than a week with EstateHub. The website is simple and professional.", ar: "وجدت المنزل الذي أريده في أقل من أسبوع عبر EstateHub. الموقع سهل واحترافي." } },
    2: { name: { en: "Sara Mohammadi", ar: "سارة محمدي" }, city: { en: "Isfahan", ar: "أصفهان" }, text: { en: "The smart search was genuinely useful and helped me find exactly the property I was looking for.", ar: "كان البحث الذكي مفيداً حقاً وساعدني في العثور على العقار الذي أبحث عنه." } },
    3: { name: { en: "Mohammad Ahmadi", ar: "محمد أحمدي" }, city: { en: "Shiraz", ar: "شيراز" }, text: { en: "Property information was complete and accurate, and contacting the agent was quick.", ar: "كانت معلومات العقارات كاملة ودقيقة، وكان التواصل مع المستشار سريعاً." } },
  }[testimonial.id];
  const name = language === "fa" ? testimonial.name : translated?.name?.[language] || testimonial.name;
  const city = language === "fa" ? testimonial.city : translated?.city?.[language] || testimonial.city;
  const text = language === "fa" ? testimonial.text : translated?.text?.[language] || testimonial.text;
  return (
    <article className="rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="mb-6 flex">

        {[...Array(testimonial.rate)].map((_, index) => (
          <Star
            key={index}
            size={20}
            className="fill-amber-400 text-amber-400"
          />
        ))}

      </div>

      <p className="leading-8 text-slate-600">
        "{text}"
      </p>

      <div className="mt-8 border-t pt-6">

        <h3 className="text-xl font-black text-slate-800">
          {name}
        </h3>

        <p className="mt-2 text-slate-500">
          {city}
        </p>

      </div>

    </article>
  );
}

export default TestimonialCard;