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

      {/* HERO */}
      <section className="relative h-[90vh] flex items-center justify-center text-center text-white">

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute w-full h-full bg-black/60"></div>

        <div className="relative z-10 max-w-3xl px-6">
          <h1 className="text-5xl font-bold mb-4">
            PK Construction
          </h1>

          <p className="text-gray-200 mb-6">
            Building strong residential & commercial structures with quality,
            trust, and precision.
          </p>

          <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold">
            Get Free Quote
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p className="text-gray-600 leading-relaxed">
          PK Construction is focused on delivering reliable construction
          services including residential buildings, interiors, tiling,
          painting, and lighting works with practical field experience.
        </p>
      </section>

      {/* FILTER BUTTONS */}
      <section className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6">Our Projects</h2>

        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full border ${
                filter === cat
                  ? "bg-black text-white"
                  : "bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group overflow-hidden rounded-xl shadow hover:shadow-xl transition"
            >
              <img
                src={p.image}
                className="h-64 w-full object-cover group-hover:scale-105 transition"
              />

              <div className="p-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white text-center py-16 mt-16">
        <h2 className="text-3xl font-bold mb-4">
          Need Construction Work?
        </h2>
        <p className="text-gray-300 mb-6">
          Contact us for residential or commercial projects.
        </p>
        <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold">
          Contact Now
        </button>
      </section>

    </div>
  );
}