import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { text } from "../data/text";

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-yellow-500 font-semibold"
      : "text-gray-700 hover:text-yellow-500 transition";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        <div className="flex items-center justify-between h-20">

          {/* ================= LOGO + LANGUAGE ================= */}
          <div className="flex items-center gap-3">

            <NavLink
              to="/"
              className="text-lg sm:text-2xl font-bold whitespace-nowrap leading-tight"
            >
              <span className="text-black">
                {lang === "en" ? "Thozhilji" : "തൊഴിൽജി"}
              </span>{" "}

              <span className="text-yellow-500">
                Construction
              </span>
            </NavLink>

            {/* LANGUAGE SWITCH */}
            <button
              onClick={toggleLang}
              className="border border-gray-300 px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm hover:bg-gray-100 transition"
            >
              {lang === "en" ? "മ" : "EN"}
            </button>

          </div>

          {/* ================= DESKTOP MENU ================= */}
          <nav className="hidden md:flex items-center gap-8">

            <NavLink to="/" className={linkStyle}>
              {lang === "en" ? "Home" : "ഹോം"}
            </NavLink>

            <NavLink to="/services" className={linkStyle}>
              {lang === "en" ? "Services" : "സേവനങ്ങൾ"}
            </NavLink>

            <NavLink to="/projects" className={linkStyle}>
              {lang === "en" ? "Projects" : "പ്രോജക്റ്റുകൾ"}
            </NavLink>

            <NavLink to="/contact" className={linkStyle}>
              {lang === "en" ? "Contact" : "ബന്ധപ്പെടുക"}
            </NavLink>

            {/* DESKTOP CALL BUTTON */}
            <a
              href="tel:+919447488537"
              className="bg-yellow-500 hover:bg-yellow-400 transition text-black px-5 py-2 rounded-lg font-semibold"
            >
              {text[lang].callNow}
            </a>

          </nav>

          {/* ================= MOBILE MENU BUTTON ================= */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`md:hidden bg-white border-t overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[450px]" : "max-h-0"
        }`}
      >

        <nav className="flex flex-col px-5 py-5 gap-5">

          <NavLink
            to="/"
            className={linkStyle}
            onClick={closeMenu}
          >
            {lang === "en" ? "Home" : "ഹോം"}
          </NavLink>

          <NavLink
            to="/services"
            className={linkStyle}
            onClick={closeMenu}
          >
            {lang === "en" ? "Services" : "സേവനങ്ങൾ"}
          </NavLink>

          <NavLink
            to="/projects"
            className={linkStyle}
            onClick={closeMenu}
          >
            {lang === "en" ? "Projects" : "പ്രോജക്റ്റുകൾ"}
          </NavLink>

          <NavLink
            to="/contact"
            className={linkStyle}
            onClick={closeMenu}
          >
            {lang === "en" ? "Contact" : "ബന്ധപ്പെടുക"}
          </NavLink>

          {/* MOBILE CALL BUTTON */}
          <a
            href="tel:+919447488537"
            className="bg-yellow-500 hover:bg-yellow-400 transition text-black text-center px-5 py-3 rounded-lg font-semibold"
          >
            {text[lang].callNow}
          </a>

        </nav>

      </div>

    </header>
  );
}