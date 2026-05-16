import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { company } from "../data/company";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { lang } = useLanguage();

  const whatsappMessage = encodeURIComponent(
    "Hi Thozhilji Construction, I would like to discuss a construction project."
  );

  return (
    <footer className="bg-black text-white mt-20">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* COMPANY */}
          <div>

            <h2 className="text-2xl font-bold mb-4 leading-tight">
              <span className="text-white">
                {lang === "en" ? "Thozhilji" : "തൊഴിൽജി"}
              </span>{" "}
              <span className="text-yellow-500">
                Construction
              </span>
            </h2>

            <p className="text-gray-400 leading-relaxed text-sm">
              {lang === "en"
                ? "Professional residential and commercial construction services with trusted workmanship and modern quality standards."
                : "വിശ്വാസ്യതയും ഗുണമേന്മയും ഉറപ്പുള്ള റെസിഡൻഷ്യൽ, കൊമേഴ്സ്യൽ നിർമ്മാണ സേവനങ്ങൾ."}
            </p>

          </div>

          {/* LINKS */}
          <div>

            <h3 className="text-lg font-semibold mb-4">
              {lang === "en" ? "Quick Links" : "ക്വിക്ക് ലിങ്കുകൾ"}
            </h3>

            <div className="flex flex-col gap-3 text-gray-400 text-sm">

              <Link to="/" className="hover:text-yellow-500 transition">
                {lang === "en" ? "Home" : "ഹോം"}
              </Link>

              <Link to="/services" className="hover:text-yellow-500 transition">
                {lang === "en" ? "Services" : "സേവനങ്ങൾ"}
              </Link>

              <Link to="/projects" className="hover:text-yellow-500 transition">
                {lang === "en" ? "Projects" : "പ്രോജക്റ്റുകൾ"}
              </Link>

              <Link to="/contact" className="hover:text-yellow-500 transition">
                {lang === "en" ? "Contact" : "ബന്ധപ്പെടുക"}
              </Link>

            </div>

          </div>

          {/* SERVICES */}
          <div>

            <h3 className="text-lg font-semibold mb-4">
              {lang === "en" ? "Services" : "സേവനങ്ങൾ"}
            </h3>

            <div className="flex flex-col gap-3 text-gray-400 text-sm">

              <p>Interior Works</p>
              <p>House Construction</p>
              <p>Tiles & Flooring</p>
              <p>Painting Works</p>
              <p>Lighting Setup</p>

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="text-lg font-semibold mb-4">
              {lang === "en" ? "Contact Info" : "ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ"}
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">

              <a
                href={`tel:${company.phone}`}
                className="flex items-center gap-3 hover:text-yellow-500 transition"
              >
                <Phone size={18} />
                {company.phone}
              </a>

              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-3 hover:text-yellow-500 transition break-all"
              >
                <Mail size={18} />
                {company.email}
              </a>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1" />
                <span>{company.location}</span>
              </div>

              <a
                href={`https://wa.me/${company.whatsapp.replace(
                  "+",
                  ""
                )}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="bg-yellow-500 hover:bg-yellow-400 text-black text-center py-3 rounded-lg font-semibold transition mt-2"
              >
                {lang === "en"
                  ? "Chat on WhatsApp"
                  : "WhatsApp വഴി ബന്ധപ്പെടുക"}
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} Thozhilji Construction.
          </p>

          <p>
            {lang === "en"
              ? "All rights reserved."
              : "എല്ലാ അവകാശങ്ങളും സംരക്ഷിച്ചിരിക്കുന്നു."}
          </p>

        </div>

      </div>

    </footer>
  );
}