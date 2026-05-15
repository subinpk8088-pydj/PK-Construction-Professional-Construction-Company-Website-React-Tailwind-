import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-white text-center p-6">
        <p>© {new Date().getFullYear()} PK Construction. All rights reserved.</p>
      </footer>
    </div>
  );
}