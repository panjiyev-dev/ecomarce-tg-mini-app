"use client";

import { useSearch } from "@/app/context/SearchContext";
import Slider from "@/components/Slider";
import CategoryList from "@/components/CategoryList";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";

export default function HomePage() {
  const { query } = useSearch(); // global search

  const filteredProducts = productsData.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pb-20 mt-16">
      <Slider />
      <CategoryList />
<h2 className="font-semibold text-lg mb-2 p-3">Mahsulotlarimiz</h2>
      <div className="grid grid-cols-2 gap-3 p-3">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)
        ) : (
          <p className="col-span-2 text-center text-gray-500">Mahsulot topilmadi</p>
        )}
      </div>
    </div>
  );
}
