"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

// Product interfeysi
interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Product[]>([]);

  // LocalStorage dan sevimlilarni o‘qish
  useEffect(() => {
    const storedLikes = localStorage.getItem("likes");
    const parsedLikes: Product[] = storedLikes ? JSON.parse(storedLikes) : [];
    setFavorites(parsedLikes);

    // Boshqa tablarda ham yangilanish
    const handleStorageChange = () => {
      const updatedLikes = localStorage.getItem("likes");
      const updated: Product[] = updatedLikes ? JSON.parse(updatedLikes) : [];
      setFavorites(updated);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Like tugmasi bosilganda sevimlidan o‘chirish
  const toggleLike = (id: number) => {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);

    // LocalStorage ga yozamiz
    localStorage.setItem("likes", JSON.stringify(updated));
  };

  if (favorites.length === 0) {
    return (
      <div className="p-6 text-center py-16">
        <h1 className="text-2xl font-bold mb-4">❤️ Sevimlilar</h1>
        <p className="text-gray-600">
          Siz hali hech qanday mahsulotni sevimlilarga qo‘shmagansiz.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 py-16">
      <h1 className="text-2xl font-bold mb-4">❤️ Sevimlilar</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {favorites.map((product) => (
          <div
            key={product.id}
            className="relative bg-white rounded-lg shadow p-2 flex flex-col"
          >
            {/* Like tugmasi */}
            <button
              onClick={() => toggleLike(product.id)}
              className="absolute top-2 right-2 z-10"
            >
              <Heart className="w-5 h-5" color="red" fill="red" />
            </button>

            {/* Mahsulotga link */}
            <Link
              href={`/products/${product.id}`}
              className="flex flex-col items-center"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-24 object-contain mx-auto"
              />
              <p className="mt-2 text-sm font-medium">{product.name}</p>
              <p className="text-orange-600 font-bold">{product.price} so'm</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
