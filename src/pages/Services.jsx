import { useLanguage } from "../context/LanguageContext";
import { text } from "../data/text";

export default function Services() {
  const { lang } = useLanguage();

  const services = lang === "en"
    ? [
        "Residential Construction",
        "Commercial Buildings",
        "Interior Works",
        "Painting & Finishing",
        "Tiles & Flooring",
        "Electrical & Lighting"
      ]
    : [
        "വാസസ്ഥല നിർമ്മാണം",
        "വ്യാപാര കെട്ടിടങ്ങൾ",
        "ഇന്റീരിയർ ജോലികൾ",
        "പെയിന്റിംഗ് & ഫിനിഷിംഗ്",
        "ടൈൽസ് & ഫ്ലോറിംഗ്",
        "ഇലക്ട്രിക്കൽ & ലൈറ്റിംഗ്"
      ];

  return (
    <div className="max-w-6xl mx-auto py-14 sm:py-20 px-4 sm:px-6">

      <h2 className="text-2xl sm:text-3xl font-bold mb-10">
        {text[lang].servicesTitle}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {services.map((s, i) => (
          <div key={i} className="p-5 sm:p-6 shadow rounded-xl">
            <h3 className="font-semibold text-sm sm:text-base">
              {s}
            </h3>
          </div>
        ))}

      </div>

    </div>
  );
}