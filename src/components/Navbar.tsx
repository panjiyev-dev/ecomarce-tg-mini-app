"use client";

import { ShoppingCart, Search } from "lucide-react";
import { useState, useEffect } from "react";
import CartModal from "./CartModal";
import { useSearch } from "@/app/context/SearchContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { query, setQuery } = useSearch(); // global search state

  const updateCartCount = () => {
    const cart = localStorage.getItem("cart");
    const parsedCart: { qty: number }[] = cart ? JSON.parse(cart) : [];
    setCartCount(parsedCart.reduce((sum, item) => sum + (item.qty || 0), 0));
  };

  useEffect(() => {
    updateCartCount();
    const handleStorage = () => updateCartCount();
    window.addEventListener("storage", handleStorage);

    const interval = setInterval(updateCartCount, 500);
    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 flex items-center justify-between bg-white shadow px-4 py-3 z-50">
      <h1 className="font-bold text-lg">Shopping App</h1>

      <div className="flex-1 mx-3">
        <div className="relative">
          <Search className="absolute top-2 left-2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Mahsulot qidirish..."
            className="w-full pl-8 pr-2 py-1 border rounded"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <button onClick={() => setOpen(true)} className="relative">
        <ShoppingCart className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        )}
      </button>

      {open && <CartModal onClose={() => setOpen(false)} />}
    </div>
  );
}
