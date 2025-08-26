// app/categories/[id]/page.js
import { notFound } from "next/navigation";
import products from "@/data/products.json";
import categories from "@/data/categories.json";
import BackButton from "@/components/BackButton";

interface Props {
  params: { id: string };
}

// This function tells Next.js which category IDs to pre-render.
export async function generateStaticParams() {
  return categories.map((category) => ({
    id: category.id.toString(),
  }));
}

export default function CategoryPage({ params }: Props) {
  const categoryId = Number(params.id);
  const category = categories.find((c) => c.id === categoryId);

  if (!category) return notFound();

  const categoryProducts = products.filter(
    (p) => p.categoryId === categoryId
  );

  return (
    <div className="p-4 py-16">
      <BackButton />
      <h1 className="text-xl font-bold mb-4">{category.name}</h1>

      {categoryProducts.length === 0 ? (
        <p>Bu kategoriya bo‘yicha mahsulotlar topilmadi.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {categoryProducts.map((p) => (
            <div
              key={p.id}
              className="border rounded-lg p-3 shadow hover:shadow-md"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-32 object-contain"
              />
              <h2 className="font-semibold mt-2">{p.name}</h2>
              <p className="text-sm text-gray-600">{p.description}</p>
              <p className="font-bold mt-1">{p.price} so‘m</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}