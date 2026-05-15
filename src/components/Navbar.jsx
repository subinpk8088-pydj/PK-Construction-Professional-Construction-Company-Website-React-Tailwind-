import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-yellow-500 font-semibold"
      : "text-gray-700 hover:text-yellow-500";

  return (
    <header className="sticky top-0 bg-white shadow z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="font-bold text-xl">
          PK <span className="text-yellow-500">Construction</span>
        </h1>

        <nav className="flex gap-6 font-medium">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/services" className={linkStyle}>Services</NavLink>
          <NavLink to="/projects" className={linkStyle}>Projects</NavLink>
          <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
        </nav>

      </div>
    </header>
  );
}