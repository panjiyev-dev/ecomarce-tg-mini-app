"use client";

import categories from "@/data/categories.json";
import Link from "next/link";

export default function CategoryList() {
  return (
    <div className="p-3">
      <h2 className="font-semibold text-lg mb-2">Bizning kategoriyalar</h2>
      <div className="grid grid-cols-3 gap-3">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/categories/${c.id}`} // shu yerda category ga o'tadi
            className="flex flex-col items-center p-3 bg-white rounded-lg shadow hover:shadow-md transition"
          >
            <img
              src={c.image}
              alt={c.name}
              className="w-12 h-12 object-contain"
            />
            <p className="text-sm text-center mt-2">{c.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
