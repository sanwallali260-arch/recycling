export default function LocationsPage() {
  const centers = [
    { name: "Green Earth Recycling Center", city: "Lahore" },
    { name: "Eco Recycle Hub", city: "Karachi" },
    { name: "Clean Future Center", city: "Islamabad" },
  ];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Recycling Centers</h2>
      <ul className="space-y-4">
        {centers.map((c, i) => (
          <li key={i} className="bg-white p-4 rounded-lg shadow flex justify-between">
            <span className="font-semibold">{c.name}</span>
            <span className="text-gray-600">{c.city}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
