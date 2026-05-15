import { useState } from "react";
import { projects } from "../data/projects";

export default function Home() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Interior", "Construction", "Tiles", "Lighting"];

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="bg-white">

      {/* ================= HERO (UNCHANGED IMAGE) ================= */}
      <section className="relative h-[90vh] flex items-center justify-center text-center text-white overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="construction"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-3xl px-6">
          <h1 className="text-5xl font-bold mb-4">
            PK Construction
          </h1>

          <p className="text-gray-200 mb-6">
            Building strong residential & commercial structures with quality,
            trust, and precision.
          </p>

          <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
            Get Free Quote
          </button>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>

        <p className="text-gray-600 leading-relaxed">
          PK Construction delivers residential buildings, interiors, tiling,
          painting, and lighting works with strong field execution and reliable
          quality standards.
        </p>
      </section>

      {/* ================= FILTER ================= */}
      <section className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6">Our Projects</h2>

        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full border transition ${
                filter === cat
                  ? "bg-black text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ================= GRID (OPTIMIZED FOR PERFORMANCE) ================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {filtered.slice(0, 12).map((p) => (
            <div
              key={p.id}
              className="relative overflow-hidden rounded-xl shadow-sm group"
            >

              {/* IMAGE */}
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                decoding="async"
                className="h-72 w-full object-cover"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-200"></div>

              {/* TEXT */}
              <div className="absolute bottom-0 p-4 text-white">
                <h3 className="font-semibold text-base">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-200">
                  {p.category}
                </p>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-black text-white text-center py-16 mt-16">
        <h2 className="text-3xl font-bold mb-4">
          Need Construction Work?
        </h2>

        <p className="text-gray-300 mb-6">
          Contact PK Construction for residential or commercial projects.
        </p>

        <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
          Contact Now
        </button>
      </section>

    </div>
  );
}