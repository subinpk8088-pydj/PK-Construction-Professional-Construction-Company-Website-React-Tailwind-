import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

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

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        <div className="flex items-center justify-between h-20">

          {/* LOGO */}
          <NavLink
            to="/"
            className="text-xl sm:text-2xl font-bold"
          >
            PK <span className="text-yellow-500">Construction</span>
          </NavLink>

          {/* DESKTOP MENU */}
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

            {/* LANGUAGE BUTTON */}
            <button
              onClick={toggleLang}
              className="border px-3 py-1 rounded-md text-sm hover:bg-gray-100 transition"
            >
              {lang === "en" ? "മലയാളം" : "English"}
            </button>

          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-white border-t overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[400px]" : "max-h-0"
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

          {/* LANGUAGE */}
          <button
            onClick={() => {
              toggleLang();
              closeMenu();
            }}
            className="border px-4 py-2 rounded-md w-fit text-sm"
          >
            {lang === "en" ? "മലയാളം" : "English"}
          </button>

          {/* CALL BUTTON */}
          <a
            href="tel:+919447488537"
            className="bg-yellow-500 text-black text-center px-5 py-3 rounded-lg font-semibold"
          >
            {lang === "en" ? "Call Now" : "ഇപ്പോൾ വിളിക്കുക"}
          </a>

        </nav>

      </div>

    </header>
  );
}