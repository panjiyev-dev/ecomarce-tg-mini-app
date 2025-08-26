"use client";
import { Heart } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false);
  const [inCart, setInCart] = useState(false);

  // Initial load va tablararo update
  useEffect(() => {
    const checkLiked = () => {
      const likes = localStorage.getItem("likes");
      const parsedLikes: Product[] = likes ? JSON.parse(likes) : [];
      setLiked(parsedLikes.some((l) => l.id === product.id));
    };

    const checkInCart = () => {
      const cart = localStorage.getItem("cart");
      const parsedCart: (Product & { qty: number })[] = cart ? JSON.parse(cart) : [];
      setInCart(parsedCart.some((item) => item.id === product.id));
    };

    checkLiked();
    checkInCart();

    const handleStorage = () => {
      checkLiked();
      checkInCart();
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [product.id]);

  const addToCart = () => {
    if (inCart) return;

    const cart = localStorage.getItem("cart");
    const parsedCart: (Product & { qty: number })[] = cart ? JSON.parse(cart) : [];
    parsedCart.push({ ...product, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(parsedCart));
    setInCart(true);
    toast.success("🛒 Savatga qo‘shildi!");
  };

  const toggleLike = () => {
    const likes = localStorage.getItem("likes");
    let parsedLikes: Product[] = likes ? JSON.parse(likes) : [];

    if (liked) {
      parsedLikes = parsedLikes.filter((l) => l.id !== product.id);
      toast("❤️ Sevimlilardan olib tashlandi", { icon: "❌" });
    } else {
      parsedLikes.push(product);
      toast("❤️ Sevimlilarga qo‘shildi", { icon: "✨" });
    }

    localStorage.setItem("likes", JSON.stringify(parsedLikes));
    setLiked(!liked);
  };

  return (
    <div className="relative bg-white rounded-lg shadow p-2 flex flex-col">
      {/* Like tugmasi */}
      <button onClick={toggleLike} className="absolute top-2 right-2 z-10">
        <Heart
          className="w-5 h-5"
          color={liked ? "red" : "gray"}
          fill={liked ? "red" : "none"}
        />
      </button>

      {/* Mahsulotga link */}
      <Link href={`/products/${product.id}`} className="flex flex-col items-center">
        <img
          src={product.image}
          alt={product.name}
          className="h-24 object-contain mx-auto"
        />
        <p className="mt-2 text-sm font-medium">{product.name}</p>
        <p className="text-orange-600 font-bold">{product.price} so'm</p>
      </Link>

      {/* Savatga qo‘shish tugmasi */}
      <button
        onClick={addToCart}
        disabled={inCart}
        className={`mt-2 py-1 rounded w-full ${
          inCart ? "bg-gray-400 text-white cursor-not-allowed" : "bg-orange-500 text-white"
        }`}
      >
        {inCart ? "Savatda mavjud" : "Savatga saqlash"}
      </button>
    </div>
  );
}
