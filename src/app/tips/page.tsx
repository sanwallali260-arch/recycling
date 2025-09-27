export default function TipsPage() {
  const tips = [
    "Separate plastics, paper, and glass before disposal.",
    "Reuse containers and bags whenever possible.",
    "Compost organic waste instead of throwing it away.",
    "Avoid single-use plastics — carry a reusable bottle or cup.",
    "Donate clothes and electronics instead of discarding them.",
  ];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Recycling Tips</h2>
      <ul className="space-y-4">
        {tips.map((tip, i) => (
          <li key={i} className="bg-white p-4 rounded-lg shadow">
            {tip}
          </li>
        ))}
      </ul>
    </section>
  );
}
