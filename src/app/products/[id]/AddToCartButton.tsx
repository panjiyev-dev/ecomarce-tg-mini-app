"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
}

export default function AddToCartButton({ product }: { product: Product }) {
  const [inCart, setInCart] = useState(false);

  useEffect(() => {
    const cart = localStorage.getItem("cart");
    const parsedCart: (Product & { qty: number })[] = cart ? JSON.parse(cart) : [];
    setInCart(parsedCart.some((item) => item.id === product.id));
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

  return (
    <button
      onClick={addToCart}
      disabled={inCart}
      className={`w-full py-2 mt-4 rounded-lg text-white ${
        inCart ? "bg-gray-400 cursor-not-allowed" : "bg-orange-500"
      }`}
    >
      {inCart ? "Savatda mavjud" : "Savatga qo‘shish"}
    </button>
  );
}
