import { useState } from "react";
import { projects } from "../data/projects";
import { useLanguage } from "../context/LanguageContext";
import { text } from "../data/text";

export default function Home() {
  const [filter, setFilter] = useState("All");
  const { lang } = useLanguage();

  const categories = [
    {
      en: "All",
      ml: "എല്ലാം",
    },
    {
      en: "Interior",
      ml: "ഇന്റീരിയർ",
    },
    {
      en: "Construction",
      ml: "നിർമാണം",
    },
    {
      en: "Tiles",
      ml: "ടൈൽസ്",
    },
    {
      en: "Lighting",
      ml: "ലൈറ്റിംഗ്",
    },
  ];

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  const openWhatsApp = () => {
    const phone = "919496313744";

    const msg = encodeURIComponent(
      lang === "en"
        ? "Hi Thozhilji Construction, I want to discuss a construction project."
        : "ഹലോ തൊഴിൽജി കൺസ്ട്രക്ഷൻ, എനിക്ക് ഒരു നിർമ്മാണ പ്രവർത്തനം സംബന്ധിച്ച് സംസാരിക്കണം."
    );

    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
  };

  return (
    <div className="bg-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center justify-center text-white">

        {/* IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="construction"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/65"></div>

        {/* CONTENT */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="max-w-3xl">

            <p className="text-yellow-400 uppercase tracking-[4px] text-xs sm:text-sm mb-4">
              Thozhilji Construction
            </p>

            <h1 className="text-4xl xs:text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              {text[lang].heroTitle}
            </h1>

            <p className="text-sm sm:text-lg text-gray-200 leading-relaxed max-w-2xl mb-8">
              {text[lang].heroDesc}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">

              {/* WHATSAPP BUTTON */}
              <button
                onClick={openWhatsApp}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-7 py-4 rounded-lg font-semibold transition w-full sm:w-auto"
              >
                {text[lang].heroBtn}
              </button>

              {/* CALL BUTTON */}
              <a
                href="tel:+919447488537"
                className="border border-white hover:bg-white hover:text-black px-7 py-4 rounded-lg transition text-center w-full sm:w-auto"
              >
                {text[lang].callNow}
              </a>

            </div>

          </div>

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-16 sm:py-24">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>

              <p className="text-yellow-500 font-semibold mb-3 uppercase tracking-wide">
                {lang === "en"
                  ? "About Company"
                  : "കമ്പനിയെക്കുറിച്ച്"}
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                {text[lang].aboutTitle}
              </h2>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {text[lang].aboutDesc}
              </p>

            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl">

              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd"
                alt="about construction"
                className="w-full h-[280px] sm:h-[400px] object-cover"
              />

            </div>

          </div>

        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="pb-16 sm:pb-24">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">

            <div>

              <p className="text-yellow-500 font-semibold uppercase tracking-wide mb-2">
                Portfolio
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold">
                {text[lang].projectsTitle}
              </h2>

            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">

              {categories.map((cat) => (
                <button
                  key={cat.en}
                  onClick={() => setFilter(cat.en)}
                  className={`px-4 py-2 rounded-full text-sm transition ${
                    filter === cat.en
                      ? "bg-black text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {lang === "en" ? cat.en : cat.ml}
                </button>
              ))}

            </div>

          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">

            {filtered.map((p) => (
              <div
                key={p.id}
                className="group rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition duration-300"
              >

                <div className="overflow-hidden">

                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition duration-500"
                  />

                </div>

                <div className="p-5">

                  <p className="text-yellow-500 text-sm mb-2">
                    {p.category}
                  </p>

                  <h3 className="text-lg font-semibold">
                    {p.title}
                  </h3>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-black text-white py-16 sm:py-24">

        <div className="max-w-4xl mx-auto text-center px-5">

          <h2 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight">
            {text[lang].ctaTitle}
          </h2>

          <p className="text-gray-300 mb-8 text-sm sm:text-lg">
            {text[lang].ctaDesc}
          </p>

          <button
            onClick={openWhatsApp}
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold transition w-full sm:w-auto"
          >
            {text[lang].contactBtn}
          </button>

        </div>

      </section>

    </div>
  );
}