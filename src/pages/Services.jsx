export default function Services() {
  const services = [
    "Residential Construction",
    "Commercial Buildings",
    "Interior Works",
    "Painting & Finishing",
    "Tiles & Flooring",
    "Electrical & Lighting Work"
  ];

  return (
    <div className="max-w-6xl mx-auto py-20 px-6">

      <h2 className="text-3xl font-bold mb-10">Our Services</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-6 shadow rounded-xl bg-white hover:shadow-lg transition">
            <h3 className="font-semibold text-lg">{s}</h3>
            <p className="text-gray-500 mt-2 text-sm">
              High-quality execution with professional site management.
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}