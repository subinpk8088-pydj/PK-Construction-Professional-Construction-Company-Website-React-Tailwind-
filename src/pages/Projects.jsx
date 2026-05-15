import { useState } from "react";
import { projects } from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Interior", "Construction", "Tiles", "Lighting"];

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="max-w-6xl mx-auto py-20 px-6">

      <h2 className="text-3xl font-bold mb-8">Our Projects</h2>

      <div className="flex gap-3 flex-wrap mb-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-full border ${
              filter === c ? "bg-black text-white" : "bg-gray-100"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="rounded-xl overflow-hidden shadow">
            <img src={p.image} className="h-64 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.category}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}