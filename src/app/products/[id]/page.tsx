import { notFound } from "next/navigation";
import products from "@/data/products.json";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import AddToCartButton from "./AddToCartButton";

interface Props {
  params: { id: string };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: String(product.id),
  }));
}

export default function ProductDetail({ params }: Props) {
  const { id } = params;
  const product = products.find((p) => String(p.id) === id);

  if (!product) return notFound();

  const related = products.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  );

  return (
    <div className="p-4 py-16">
      <BackButton />
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover rounded-lg"
      />

      <h1 className="text-2xl font-bold mt-4">{product.name}</h1>
      <p className="text-gray-600 mt-2">{product.description}</p>
      <p className="text-xl font-semibold mt-2">{product.price} so'm</p>

      {/* Client Component */}
      <AddToCartButton product={product} />

      <h2 className="text-lg font-bold mt-6 mb-2">
        Shu kategoriyadagi boshqa mahsulotlar
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {related.map((item) => (
          <Link
            key={item.id}
            href={`/products/${item.id}`}
            className="border p-2 rounded-lg flex flex-col items-center"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-md"
            />
            <p className="text-sm mt-2">{item.name}</p>
            <p className="text-xs text-gray-500">{item.price} so'm</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
