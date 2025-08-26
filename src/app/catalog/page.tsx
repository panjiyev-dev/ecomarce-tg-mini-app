import categories from "@/data/categories.json";

export default function CatalogPage() {
  return (
    <div className="p-6 py-16">
      <h1 className="text-2xl font-bold mb-4">📦 Katalog</h1>
      <div className="grid grid-cols-3 gap-3">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`/categories/${c.id}`}
            className="flex flex-col items-center p-3 bg-white rounded-lg shadow hover:shadow-md transition"
          >
            <img
              src={c.image}
              alt={c.name}
              className="w-12 h-12 object-contain"
            />
            <p className="text-sm text-center mt-2">{c.name}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
